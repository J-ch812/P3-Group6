// https://stackoverflow.com/questions/41823996/getting-next-available-id
package com.sw3group6.backend.repository;


import com.sw3group6.backend.model.*;
import tools.jackson.databind.ObjectMapper;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

@org.springframework.stereotype.Repository

public class Repository {

    ObjectMapper objectMapper = new ObjectMapper();
    File ConferenceJsonfile = new File("Backend/Json/Conference.json");

    // Template
    //** Læser hele JSON filen og omdanner det til et Java obejct, med alle templates
    public List<Template> findAll() {
        ConferenceJsonData data = objectMapper.readValue(ConferenceJsonfile, ConferenceJsonData.class);
        return data.getTemplate();
    }

    public Template save(Template template) {
        ConferenceJsonData data = objectMapper.readValue(ConferenceJsonfile, ConferenceJsonData.class);

        List<Template> templates = data.getTemplate();
        //templates.add(templateform); // sprøg sabrin????

        int Id = templates.stream().mapToInt(Template::getTemplateId).max().orElse(0) + 1;
        template.setTemplateId(Id);

        templates.add(template);

        //Gemmer dne nye liste i Json
        objectMapper.writeValue(ConferenceJsonfile, data);
        return template;
    }

// Activity

    public void destroyTemplate(int templateId) {
        ConferenceJsonData data = objectMapper.readValue(ConferenceJsonfile, ConferenceJsonData.class);

        List<Template> templates = data.getTemplate();

        templates.removeIf(template -> template.getTemplateId() == templateId);
        objectMapper.writeValue(ConferenceJsonfile, data);
    }

    // henter alle activteterrne fra session
    public List<Activity> findAllActivities() {
        ConferenceJsonData data = objectMapper.readValue(ConferenceJsonfile, ConferenceJsonData.class);

        List<Activity> activities = new ArrayList<>();

        for (Session session : data.getConference().getProgramSchedule().getSession()) {
            activities.addAll(session.getActivity());
        }
        return activities;
    }


//User

    public User findUser() {
        ConferenceJsonData data = objectMapper.readValue(ConferenceJsonfile, ConferenceJsonData.class);
        return data.getUser();
    }

    public User saveUser(User user) {
        ConferenceJsonData data = objectMapper.readValue(ConferenceJsonfile, ConferenceJsonData.class);
        data.setUser(user);

        //Gemmer dne nye liste i Json
        objectMapper.writeValue(ConferenceJsonfile, data);
        return user;
    }

    // Henter konferencen fra JSON-filen.
    public Conference findConference() {

        // readValue(): Læser JSON-filen og omdanner
        // dens indhold til et Java-objekt.
        ConferenceJsonData data = objectMapper.readValue(
                ConferenceJsonfile, ConferenceJsonData.class);

        // Returnerer konferencen fra Java-objektet.
        return data.getConference();
    }

}
