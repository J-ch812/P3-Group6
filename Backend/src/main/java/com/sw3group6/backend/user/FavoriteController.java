package com.sw3group6.backend.user;

import com.sw3group6.backend.repository.Repository;
import com.sw3group6.backend.template.Template;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Set;

/**
 * Handles the API operations for a user's favorite templates.
 * Keeping these routes together makes the controller responsible for one feature.
 */
@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/v1/")
public class FavoriteController {

    private final Repository repository;

    /** Spring supplies the repository that reads and writes the JSON data. */
    public FavoriteController(Repository repository) {
        this.repository = repository;
    }

    /** Add the submitted template to the stored user's favorites. */
    @PostMapping("/addFavorite")
    public User addFavorite(@RequestBody FavoriteRequest request) {
        return repository.updateUser(user -> user.addFavorite(request.template()));
    }

    /** The client only needs to send a template, not a whole user object. */
    public record FavoriteRequest(Template template) {
    }

    /** Remove a favorite by its stable template ID. */
    @PostMapping("/removeFavorite")
    public User removeFavorite(@RequestBody RemoveFavoriteRequest request) {
        return repository.updateUser(user -> user.removeFavorite(request.templateId()));
    }

    /** The template ID is all the server needs to remove a favorite. */
    public record RemoveFavoriteRequest(int templateId) {
    }

    /** Return the favorite templates saved for the user. */
    @GetMapping("/MyFavorites")
    public Set<Template> getFavorites() {
        return repository.findUser().getFavouriteTemplates();
    }
}
