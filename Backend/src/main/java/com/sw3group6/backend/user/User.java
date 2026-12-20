package com.sw3group6.backend.user;

import com.sw3group6.backend.personalschedule.PersonalSchedule;
import com.sw3group6.backend.template.Template;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.HashSet;
import java.util.Set;

//@Document(value = "user") //annotation from MongoDB
// Jackson needs a no-argument constructor and accessors to map this class to JSON.
// Avoid @Data: generated equality and hash code would depend on mutable nested fields.
@Getter
@Setter
@NoArgsConstructor
public class User {

    // These profile fields are stored in the JSON file even though this app does not edit them yet.
    private String emailAddress;
    private String firstName;
    private String lastName;
    // Sets prevent the same template from being stored twice in these collections.
    private Set<Template> uploadedTemplates = new HashSet<>();
    private Set<Template> favouriteTemplates = new HashSet<>();
    // Each user owns one personal schedule, initialized so it is ready to use after JSON loading.
    private PersonalSchedule personalSchedule = new PersonalSchedule();

    /** Add a template to favorites. The Set prevents duplicate entries. */
    public void addFavorite(Template template) {
        favouriteTemplates.add(template);
    }

    /** Remove the favorite that has the supplied template ID. */
    public void removeFavorite(int templateId) {
        favouriteTemplates.removeIf(template -> template.getTemplateId() == templateId);
    }

    /** Track a template created by this user. */
    public void addUploadedTemplates(Template template) {
        uploadedTemplates.add(template);
    }

    /** Remove a deleted template from the user's uploaded-template list. */
    public void removeUploadedTemplate(int templateId) {
        uploadedTemplates.removeIf(template -> template.getTemplateId() == templateId);
    }
}
