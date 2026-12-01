package com.sw3group6.backend.controller;


import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.repository.TemplateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/")
public class TemplateController {

    @Autowired
    private TemplateRepository templateRepository;

    // get all templates
    @GetMapping("/myTemplates")
    public List<Template> getAllTemplates(){
        return templateRepository.findAll();
    }

    @PostMapping("/uploadTemplate")
    public Template uploadTemplate(@RequestBody Template template) {
        return templateRepository.save(template);
    }
}
