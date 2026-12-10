package com.sw3group6.backend.controller;


import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.model.TemplateForm;
import com.sw3group6.backend.repository.Repository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.sw3group6.backend.model.ProgramSchedule;
import com.sw3group6.backend.model.Activity;


import com.sw3group6.backend.model.Activity;
import com.sw3group6.backend.model.TemplateSchedule;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/v1/")
public class TemplateController {

    @Autowired
    private Repository Repository;

    @Autowired
    private CreateTemplateController createTemplateController;

    // get all templates
    @GetMapping("/myTemplates")
    public List<Template> getAllTemplates(){
        return Repository.findAll();
    }

    // får den færdige template fra createTemplateController og bruger repository til at gemme det.
    @PostMapping("/createTemplate")
    public Template uploadTemplate(@RequestBody TemplateForm templateform) {
        Template template = createTemplateController.createTemplate(templateform);

        //if (template == null) {
        //    );
        //}
        return Repository.save(template);
    }

    @PostMapping("CheckConflict")
    public boolean CheckConflict(@RequestBody ConflictRequest request) {
        return request.schedule().checkConflict(request.activity());

        }
    @PostMapping("/importActivity")
    public TemplateSchedule ImportActivity(@RequestBody ImportActivityRequest request) {
        request.schedule().importActivity(request.activity());
        return request.schedule();

    }
    @PostMapping("/tagFilter")
    public List <Activity>TagFilter(@RequestBody TagFilterRequest request) {
        return request.schedule().themeFilter(request.selectedTags());

    }

    @PostMapping("/destroyTemmplate/{templateId}")
    public void destroyTemplate(@PathVariable int templateId) {
        Repository.destroyTemplate(templateId);
    }

    public record ConflictRequest(
        TemplateSchedule schedule,
        Activity activity
) { }
    public record ImportActivityRequest(
            TemplateSchedule schedule,
            Activity activity
    ){}
    public record ImportScheduleRequest(
            TemplateSchedule templateSchedule,
            ProgramSchedule programschedule
    ){}
    public record TagFilterRequest(
            ProgramSchedule schedule,
            List<String> selectedTags
    ){}

}
