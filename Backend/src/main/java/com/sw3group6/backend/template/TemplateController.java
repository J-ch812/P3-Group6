//https://www.youtube.com/watch?v=G46fjVzQ7BQ&t=4844s 4 min til create template

package com.sw3group6.backend.template;


import com.sw3group6.backend.activity.Activity;
import com.sw3group6.backend.program.ProgramSchedule;
import com.sw3group6.backend.repository.Repository;
import com.sw3group6.backend.user.User;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;


import java.util.List;
import java.util.Set;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/v1/")
public class TemplateController {
    private final Repository repository;
    private final CreateTemplateController createTemplateController;

    /** Constructor injection makes this controller's required collaborators explicit. */
    public TemplateController(Repository repository, CreateTemplateController createTemplateController) {
        this.repository = repository;
        this.createTemplateController = createTemplateController;
    }

    // get brugerens egne templates
    @GetMapping("/UploadedTemplates")
    public Set<Template> getUploadedTemplates() {

        //Henter Userens Json
        User user = repository.findUser();

        //henter metoden UploadedTemplates() fra user.java
        return user.getUploadedTemplates();
    }

    // get all templates
    @GetMapping("/AllTemplates")
    public List<Template> getAllTemplates() {

        //henter metoden findAll() fra repository
        return repository.findAll();
    }

    // finder en template ufra dens id
    @GetMapping("/AllTemplates/{id}")
    public Template getTemplateById(@PathVariable int id) {
        for (Template template : repository.findAll()) {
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

        return repository.saveTemplateAndAddToUser(template);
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
        repository.destroyTemplate(templateId);
    }

    public record ImportActivityRequest(
            TemplateSchedule schedule,
            Activity activity
    ) {
    }

    public record TagFilterRequest(
            ProgramSchedule schedule,
            List<String> selectedTags
    ) {
    }
}
