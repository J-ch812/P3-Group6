//https://www.youtube.com/watch?v=G46fjVzQ7BQ&t=4844s 4 min til create template

package com.sw3group6.backend.controller;


import com.sw3group6.backend.model.*;
import com.sw3group6.backend.repository.Repository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;


import java.util.List;
import java.util.Set;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/v1/")
public class TemplateController {

    @Autowired
    private Repository Repository;

    @Autowired
    private CreateTemplateController createTemplateController;

    // get brugerens egne templates
    @GetMapping("/UploadedTemplates")
    public Set<Template> getUploadedTemplates() {

        //Henter Userens Json
        User user = Repository.findUser();

        //henter metoden UploadedTemplates() fra user.java
        return user.getUploadedTemplates();
    }

    // get all templates
    @GetMapping("/AllTemplates")
    public List<Template> getAllTemplates() {

        //henter metoden findAll() fra repository
        return Repository.findAll();
    }

    // finder en template ufra dens id
    @GetMapping("/AllTemplates/{id}")
    public Template getTemplateById(@PathVariable int id) {
        for (Template template : Repository.findAll()) {
            if (template.getTemplateId() == id) {
                return template;
            }
        }
        throw new ResponseStatusException(HttpStatus.NOT_FOUND);
    }

    // får den færdige template fra createTemplateController og bruger repository til at gemme det.
    @PostMapping("/createTemplate")
    public Template uploadTemplate(@RequestBody TemplateForm templateform) {
        Template template = createTemplateController.createTemplate(templateform);

        Template SavedTemplate = Repository.save(template);

        User user = Repository.findUser();
        user.addUploadedTemplates(SavedTemplate);
        Repository.saveUser(user);

        return SavedTemplate;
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
    public List<Activity> TagFilter(@RequestBody TagFilterRequest request) {
        return request.schedule().themeFilter(request.selectedTags());

    }

    @PostMapping("/destroyTemmplate/{templateId}")
    public void destroyTemplate(@PathVariable int templateId) {
        Repository.destroyTemplate(templateId);
    }

    public record ConflictRequest(
            TemplateSchedule schedule,
            Activity activity
    ) {
    }

    public record ImportActivityRequest(
            TemplateSchedule schedule,
            Activity activity
    ) {
    }

    public record ImportScheduleRequest(
            TemplateSchedule templateSchedule,
            ProgramSchedule programschedule
    ) {
    }

    public record TagFilterRequest(
            ProgramSchedule schedule,
            List<String> selectedTags
    ) {
    }

}
