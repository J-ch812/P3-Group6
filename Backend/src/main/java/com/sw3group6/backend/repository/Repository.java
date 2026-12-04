package com.sw3group6.backend.repository;


import com.sw3group6.backend.model.ConferenceJsonData;
import com.sw3group6.backend.model.Template;
import tools.jackson.databind.ObjectMapper;

import java.io.File;
import java.util.List;

@org.springframework.stereotype.Repository

public class Repository {

    ObjectMapper objectMapper = new ObjectMapper();
    File ConferenceJsonfile = new File("Backend/Json/Conference.json");

    // Template
    public List<Template> findAll() {
        ConferenceJsonData data = objectMapper.readValue(ConferenceJsonfile, ConferenceJsonData.class);
        return data.getTemplate();
    }

    public Template save(Template template) {
        ConferenceJsonData data = objectMapper.readValue(ConferenceJsonfile, ConferenceJsonData.class);

        List<Template> templates = data.getTemplate();
        templates.add(template);

        //Gemmer dne nye liste i Json
        objectMapper.writeValue(ConferenceJsonfile, data);
        return template;
    }

// Activity

}
