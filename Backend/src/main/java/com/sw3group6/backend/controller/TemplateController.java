package com.sw3group6.backend.controller;


import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.model.TemplateForm;
import com.sw3group6.backend.repository.Repository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.sw3group6.backend.model.Activity;
import com.sw3group6.backend.model.TemplateSchedule;

import java.util.List;

@RestController
@RequestMapping("/api/v1/")
public class TemplateController {

    @Autowired
    private Repository Repository;

    // get all templates
    @GetMapping("/myTemplates")
    public List<Template> getAllTemplates(){
        return Repository.findAll();
    }


    @PostMapping("/createTemplate")
    public Template uploadTemplate(@RequestBody TemplateForm templateform) {
        return Repository.save(templateform);
    }

    @PostMapping("CheckConflict")
    public boolean CheckConflict(@RequestBody ConflictRequest request) {
        return request.schedule().checkConflict(request.activity());

        }

     public record ConflictRequest(
        TemplateSchedule schedule,
        Activity activity
) { }

}
