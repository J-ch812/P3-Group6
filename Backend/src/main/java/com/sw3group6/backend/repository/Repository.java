package com.sw3group6.backend.repository;

import com.sw3group6.backend.activity.Activity;
import com.sw3group6.backend.program.Conference;
import com.sw3group6.backend.template.Template;
import com.sw3group6.backend.user.User;
import tools.jackson.databind.ObjectMapper;

import java.io.File;
import java.nio.file.Path;
import java.util.List;
import java.util.function.Consumer;

@org.springframework.stereotype.Repository
public class Repository {
    ObjectMapper objectMapper = new ObjectMapper();
    private final File conferenceJsonFile = resolveConferenceJsonFile();

    private File resolveConferenceJsonFile() {
        // Maven runs from Backend, while launching from the repository root adds the Backend prefix.
        Path backendRelativePath = Path.of("Json", "Conference.json");
        if (backendRelativePath.toFile().exists()) {
            return backendRelativePath.toFile();
        }
        return Path.of("Backend", "Json", "Conference.json").toFile();
    }

    /** Read all templates from the JSON data file. */
    public synchronized List<Template> findAll() {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        return data.getTemplate();
    }

    /**
     * Remove a template from every place where it is stored, then write the
     * complete JSON document once while holding the repository lock.
     */
    public synchronized void destroyTemplate(int templateId) {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        List<Template> templates = data.getTemplate();

        templates.removeIf(template -> template.getTemplateId() == templateId);
        // The user keeps separate collections for uploaded and favorite templates.
        // Remove the ID from both so deleted templates cannot appear in those API results.
        User user = data.getUser();
        if (user != null) {
            user.removeUploadedTemplate(templateId);
            user.removeFavorite(templateId);
        }
        objectMapper.writeValue(conferenceJsonFile, data);
    }

    //Reads the conference JSON and collects activities from every session into one flat list
        // for API reads such as GET /Activities and activity lookup by ID. This method does not
        // modify or save the JSON; activities remain stored under their sessions.
    public synchronized List<Activity> findAllActivities() {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        // Keep API activity lookups aligned with the session-based conference structure.
        return data.getConference().getProgramSchedule().flattenSessionActivities();
    }

    public synchronized User findUser() {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        return data.getUser();
    }

    private synchronized User saveUser(User user) {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        data.setUser(user);

        // Save the updated user data back to the conference JSON file.
        objectMapper.writeValue(conferenceJsonFile, data);
        return user;
    }

    /**
     * Read, change, and save the user while holding one repository lock.
     * This prevents two user requests from both reading old data and then
     * overwriting one another when they save their changes.
     */
    public synchronized User updateUser(Consumer<User> change) {
        User user = findUser();
        change.accept(user);
        return saveUser(user);
    }

    /**
     * Save a newly created template and attach it to the user's uploads as one
     * operation. Both changes are written to the same JSON document together.
     */
    public synchronized Template saveTemplateAndAddToUser(Template template) {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        List<Template> templates = data.getTemplate();

        int id = templates.stream().mapToInt(Template::getTemplateId).max().orElse(0) + 1;
        template.setTemplateId(id);
        templates.add(template);
        data.getUser().addUploadedTemplates(template);

        objectMapper.writeValue(conferenceJsonFile, data);
        return template;
    }

    // Henter konferencen fra JSON-filen.
    public synchronized Conference findConference() {
        // readValue(): Læser JSON-filen og omdanner
        // dens indhold til et Java-objekt.
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        // Returnerer konferencen fra Java-objektet.
        return data.getConference();
    }
}
