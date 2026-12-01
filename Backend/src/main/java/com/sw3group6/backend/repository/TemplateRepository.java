package com.sw3group6.backend.repository;


import com.sw3group6.backend.model.Template;
import org.springframework.stereotype.Repository;
import tools.jackson.databind.ObjectMapper;

import java.io.File;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Repository
public class TemplateRepository {

    ObjectMapper objectMapper = new ObjectMapper();
    File TemplateJsonfile = new File("Backend/Json/Template.json");


    public List<Template> findAll() {
        Template[] templates = objectMapper.readValue(TemplateJsonfile, Template[].class);
        return new ArrayList<>(Arrays.asList(templates));
    }

    public Template save(Template template) {
        List<Template> templates = findAll();
        templates.add(template);
        objectMapper.writeValue(TemplateJsonfile, templates);
        return template;
    }
}
