// https://stackoverflow.com/questions/41823996/getting-next-available-id
package com.sw3group6.backend.repository;

import com.sw3group6.backend.model.Activity;
import com.sw3group6.backend.model.Conference;
import com.sw3group6.backend.model.ConferenceJsonData;
import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.model.User;
import tools.jackson.databind.ObjectMapper;

import java.io.File;
import java.util.List;

@org.springframework.stereotype.Repository
public class Repository {

    ObjectMapper objectMapper = new ObjectMapper();
    File conferenceJsonFile = new File("Backend/Json/Conference.json");

    // Template
    //** Læser hele JSON filen og omdanner det til et Java obejct, med alle templates
    public List<Template> findAll() {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        return data.getTemplate();
    }

    public Template save(Template template) {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        List<Template> templates = data.getTemplate();
        //templates.add(templateform); // sprøg sabrin????

        int id = templates.stream().mapToInt(Template::getTemplateId).max().orElse(0) + 1;
        template.setTemplateId(id);
        templates.add(template);

        // Save the updated template list back to the conference JSON file.
        objectMapper.writeValue(conferenceJsonFile, data);
        return template;
    }

    public void destroyTemplate(int templateId) {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        List<Template> templates = data.getTemplate();

        templates.removeIf(template -> template.getTemplateId() == templateId);
        objectMapper.writeValue(conferenceJsonFile, data);
    }

    //Reads the conference JSON and collects activities from every session into one flat list
        // for API reads such as GET /Activities and activity lookup by ID. This method does not
        // modify or save the JSON; activities remain stored under their sessions.
    public List<Activity> findAllActivities() {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        // Keep API activity lookups aligned with the session-based conference structure.
        return data.getConference().getProgramSchedule().flattenSessionActivities();
    }

    public User findUser() {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        return data.getUser();
    }

    public User saveUser(User user) {
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        data.setUser(user);

        // Save the updated user data back to the conference JSON file.
        objectMapper.writeValue(conferenceJsonFile, data);
        return user;
    }

    // Henter konferencen fra JSON-filen.
    public Conference findConference() {
        // readValue(): Læser JSON-filen og omdanner
        // dens indhold til et Java-objekt.
        ConferenceJsonData data = objectMapper.readValue(conferenceJsonFile, ConferenceJsonData.class);
        // Returnerer konferencen fra Java-objektet.
        return data.getConference();
    }
}