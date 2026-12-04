package com.sw3group6.backend.model;

import java.util.ArrayList;
import java.util.List;

public class ProgramSchedule extends Schedule {
    private List<Session> session; //List to store sessions

    //importActivity()
    //tagFilter()

    public List<Activity> tagFilter(List<String> selectedTags) {

        List<Activity> filteredActivities = new ArrayList<>();

        for (Activity currentActivity : getActivity()) {

            if (currentActivity.getTag().contains(selectedTags)) {

                filteredActivities.add(currentActivity);
            }
        }
        return filteredActivities;
    }

}
