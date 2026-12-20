package com.sw3group6.backend.personalschedule;

import com.sw3group6.backend.activity.Activity;
import com.sw3group6.backend.repository.Repository;
import com.sw3group6.backend.user.User;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Handles API operations that read or change the user's personal schedule. */
@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/v1/")
public class PersonalScheduleController {

    private final Repository repository;

    /** Spring supplies the repository that reads and writes the JSON data. */
    public PersonalScheduleController(Repository repository) {
        this.repository = repository;
    }

    /** Add an activity to the user's schedule and save the updated user. */
    @PostMapping("/importPersonalActivity")
    public User importPersonalActivity(@RequestBody Activity activity) {
        return repository.updateUser(user -> user.getPersonalSchedule().importActivity(activity));
    }

    /** Remove an activity by ID; the request does not need to include a user. */
    @PostMapping("/removePersonalActivity")
    public User removePersonalActivity(@RequestBody RemoveActivityRequest request) {
        return repository.updateUser(user -> user.getPersonalSchedule().removeActivity(request.activityId()));
    }

    public record RemoveActivityRequest(int activityId) {
    }

    /** Return the activities currently in the user's schedule. */
    @GetMapping("/MyPersonalSchedule")
    public List<Activity> getPersonalSchedule() {
        return repository.findUser().getPersonalSchedule().getActivity();
    }

    /** Check whether the proposed activity overlaps an existing scheduled activity. */
    @PostMapping("/CheckConflict")
    public boolean checkConflict(@RequestBody Activity activity) {
        return repository.findUser().getPersonalSchedule().checkConflict(activity);
    }
}
