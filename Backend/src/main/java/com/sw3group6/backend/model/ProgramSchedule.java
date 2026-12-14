package com.sw3group6.backend.model;

import java.util.ArrayList;
import java.util.List;

public class ProgramSchedule extends Schedule {
    private List<Session> session; //List to store sessions

    //returnere listen af sessioner i en conference program
    public List<Session> getSession() {
        return session;
    }

    // Tildeler en liste af sessions til konferenceprogrammet.
    // this.session refererer til klassens instansvariabel,
    // mens session refererer til metodens parameter.
    public void setSession(List<Session> session) {
        this.session = session;
    }



    //importActivity()


    // List<String> allows the user to select multiple themes.
    public List<Activity> themeFilter(List<String> selectedThemes) {

        // isEmpty(): Checks whether the list contains no elements.
        // Returns all activities when no themes are selected.
        if (selectedThemes.isEmpty()) {
            return getActivity();
        }

        // Creates a new list to keep the original activity list unchanged.
        List<Activity> filteredActivities = new ArrayList<>();

        // Enhanced for-loop: Iterates through all activities.
        for (Activity currentActivity : getActivity()) {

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
}
