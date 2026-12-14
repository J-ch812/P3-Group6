//Source: https://www.youtube.com/watch?v=pF2yicu5b0s

package com.sw3group6.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashSet;
import java.util.Set;

//@Document(value = "user") //annotation from MongoDB
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    //@Id //annotation from Spring Data to MongoDB
    private String emailAddress; //Primary key (or since we don't have a database, it's the attribute used to identify users)
    private String firstName;
    private String lastName;
    private Set<Template> uploadedTemplates = new HashSet<>(); //IDK //List(ordnede) vs Set (uordnede men ingen dublicat)
    private Set<Template> favouriteTemplates  = new HashSet<>(); //IDK
    private PersonalSchedule personalSchedule = new PersonalSchedule();

    
    public void addFavorite(Template template){
        favouriteTemplates.add(template);
    }

    public void removeFavorite(int templateId){
        favouriteTemplates.removeIf(template -> template.getTemplateId() == templateId);
    }

    public void addUploadedTemplates(Template template){
        uploadedTemplates.add(template);
    }
}
