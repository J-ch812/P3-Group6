package com.sw3group6.backend.controller;

import com.sw3group6.backend.model.Activity;
import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.model.TemplateSchedule;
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
    ) {}

    @PostMapping("/removeFavorite")
    public User removeFavorite(@RequestBody UserController.RemoveFavoriteRequest request) {
        User user = Repository.findUser();
        user.removeFavorite(request.templateId);
    return Repository.saveUser(user);
    }

    public record RemoveFavoriteRequest(
            User user,
            int templateId
    ) {}

    //Import
    @PostMapping("/importPersonalActivity")
    public User importActivty(@RequestBody Activity activity) {
        User user = Repository.findUser();
        user.getPersonalSchedule().importActivity(activity);
        return Repository.saveUser(user);
    }

}
