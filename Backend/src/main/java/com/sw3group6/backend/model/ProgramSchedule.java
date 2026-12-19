package com.sw3group6.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data //generates getters and setters for ProgramSchedule’s fields
@NoArgsConstructor //Provides the constructors
@AllArgsConstructor //Provides the constructors
public class ProgramSchedule {
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private List<Session> session; //List to store sessions

    // List<String> allows the user to select multiple themes.
    public List<Activity> themeFilter(List<String> selectedThemes) {

        // isEmpty(): Checks whether the list contains no elements.
        // Returns all activities when no themes are selected.
        // flattenSessionActivities() instead of getActivity()
        if (selectedThemes.isEmpty()) {
            return flattenSessionActivities();
        }

        // Creates a new list to keep the original activity list unchanged.
        List<Activity> filteredActivities = new ArrayList<>();

        // Enhanced for-loop: Iterates through all activities.
        for (Activity currentActivity : flattenSessionActivities()) {

            // Skips activities without a theme list.
            // continue: Moves to the next iteration of the loop.
            if (currentActivity.getTheme() == null) {
                continue;
            }

            // Checks each activity against the selected themes.
            for (String selectedTheme : selectedThemes) {

                // contains(): Checks whether the activity has the selected theme.
                if (currentActivity.getTheme().contains(selectedTheme)) {

                    // add(): Stores the matching activity in the new list.
                    filteredActivities.add(currentActivity);

                    // break: Exits the inner loop to prevent duplicates.
                    break;
                }
            }
        }

        // Returns activities matching at least one selected theme.
        return filteredActivities;
    }

    //Collects the activities nested in every session into one temporary list.
    // This lets operations such as filtering search the whole program without
        // storing a second, top-level copy of the conference activities.
    public List<Activity> flattenSessionActivities() {
        List<Activity> activities = new ArrayList<>();
        if (session == null) {
            return activities;
        }

        for (Session currentSession : session) {
            if (currentSession.getActivity() != null) {
                activities.addAll(currentSession.getActivity());
            }
        }
        return activities;
    }
}