package com.sw3group6.backend.controller;

import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.model.User;
import com.sw3group6.backend.repository.Repository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/")
public class UserController {

    @Autowired
    private Repository Repository;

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

}
