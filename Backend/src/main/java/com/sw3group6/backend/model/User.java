package com.sw3group6.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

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
    private String fullName;
    private String password; //**??** Should this be here?
    private Set<String> uploadedTemplates; //IDK //List vs Set
    private Set<String> favouriteTemplates; //IDK
}
