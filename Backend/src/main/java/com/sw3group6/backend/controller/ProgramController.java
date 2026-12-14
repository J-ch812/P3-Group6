package com.sw3group6.backend.controller;

import com.sw3group6.backend.model.Activity;
import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.repository.Repository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import com.sw3group6.backend.model.Conference;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

// Tillader Angular-frontenden at kommunikere med backenden.
@CrossOrigin(origins = "http://localhost:4200")

// Fortæller Spring Boot, at klassen håndterer HTTP-anmodninger
// og returnerer data direkte i HTTP-svaret.
@RestController

// Definerer den fælles URL-sti for controllerens endpoints.
@RequestMapping("/api/v1/")
public class ProgramController {

    @Autowired
    // Gemmer en reference til Repository, så controlleren
    // kan hente konferencedata.
    // final betyder, at referencen ikke kan ændres efter initialisering.
    private final Repository repository;

    // Constructor: Modtager Repository gennem Dependency Injection.
    // Spring Boot leverer automatisk Repository-objektet.
    public ProgramController(Repository repository) {
        this.repository = repository;
    }

    // @GetMapping: Definerer et endpoint, der håndterer HTTP GET-anmodninger.
    // GET anvendes, fordi vi ønsker at hente data uden at ændre dem.
    @GetMapping("/conference")
    public Conference getConference() {

        // Kalder findConference() i Repository for at hente konferencen.
        // Returnerer konferencen, som Spring Boot konverterer til JSON.
        return repository.findConference();
    }

    // finder en activty ufra dens id
    @GetMapping("/Activities/{id}")
    public Activity getTActivityById(@PathVariable int id) {
        for (Activity activity : repository.findAllActivities()) {
            if (activity.getActivityId() == id) {
                return activity;
            }
        }
        throw new ResponseStatusException(HttpStatus.NOT_FOUND);
    }

    // get all activty
    @GetMapping("/Activities")
    public List<Activity> getAllActivities() {

        //henter metoden findAllActivities() fra repository
        return repository.findAllActivities();
    }

}