package com.sw3group6.backend.controller;

import com.sw3group6.backend.model.Activity;

import java.util.List;
import java.util.Set;

import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.model.User;
import com.sw3group6.backend.repository.Repository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/v1/")
public class UserController {

    @Autowired
    private Repository Repository;

    //Favorite
    @PostMapping("/addFavorite")
    public User addFavorite(@RequestBody UserController.FavoriteRequest request) {
        User user = Repository.findUser();
        user.addFavorite(request.template());
        return Repository.saveUser(user);
    }

    public record FavoriteRequest(
            User user,
            Template template
    ) {
    }

    @PostMapping("/removeFavorite")
    public User removeFavorite(@RequestBody UserController.RemoveFavoriteRequest request) {
        User user = Repository.findUser();
        user.removeFavorite(request.templateId);
        return Repository.saveUser(user);
    }

    public record RemoveFavoriteRequest(
            User user,
            int templateId
    ) {
    }

    // @GetMapping: Definerer et endpoint, der håndterer HTTP GET-anmodninger.
    // GET anvendes, fordi vi ønsker at hente data uden at ændre dem.
    @GetMapping("/MyFavorites")
    public Set<Template> getFavorites() {
        //Henter Userens Json
        User user = Repository.findUser();

        // Kalder findConference() i Repository for at hente konferencen.
        // Returnerer konferencen, som Spring Boot konverterer til JSON.
        return user.getFavouriteTemplates();
    }

    //Activity
    @PostMapping("/importPersonalActivity")
    // synchronized makes simultaneous import requests to this controller wait and run one at a time.
    // This protects the full read-check-save sequence: the next request reads the schedule after the first one saves.
    public synchronized User importActivty(@RequestBody Activity activity) {
        User user = Repository.findUser();
        user.getPersonalSchedule().importActivity(activity);
        return Repository.saveUser(user);
    }

    @PostMapping("/removePersonalActivity")
    public User removePersonalActivity(@RequestBody UserController.RemoveActivtyRequest request) {
        User user = Repository.findUser();
        user.getPersonalSchedule().removeActivity(request.activityId);

        // gemmer og retunere den opadatere bruger
        return Repository.saveUser(user);
    }

    public record RemoveActivtyRequest(
            User user,
            int activityId
    ) {
    }

    @GetMapping("/MyPersonalSchedule")
    public List<Activity> getPersonalSchedule() {
        User user = Repository.findUser();
        return user.getPersonalSchedule().getActivity();
    }

    @PostMapping("/CheckConflict")
    public boolean CheckConflict(@RequestBody Activity activity) {
        User user = Repository.findUser();
        return user.getPersonalSchedule().checkConflict(activity);
    }

}


