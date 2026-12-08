package com.sw3group6.backend.model;

import java.util.ArrayList;
import java.util.List;

public class ProgramSchedule extends Schedule {
    private List<Session> session; //List to store sessions

    //importActivity()


    // List<String> allows the user to select multiple tags.
    public List<Activity> tagFilter(List<String> selectedTags) {

        // Avoids unnecessary filtering when no tags are selected.
        if (selectedTags.isEmpty()) {
            return getActivity();
        }

        // A new list keeps the original activity list unchanged.
        List<Activity> filteredActivities = new ArrayList<>();

        // Goes through all activities in the program.
        for (Activity currentActivity : getActivity()) {

            // Checks each activity against the selected tags.
            for (String selectedTag : selectedTags) {

                // contains() makes it easy to check for matching tags.
                if (currentActivity.getTag().contains(selectedTag)) {

                    // add() stores the entire matching activity in the new list
                    // without changing the original conference program.
                    filteredActivities.add(currentActivity);

                    // Prevents the same activity from being added twice.
                    break;
                }
            }
        }
        // Returns the activities that match at least one selected tag.
        return filteredActivities;
    }

}
