//Source: https://www.youtube.com/watch?v=pF2yicu5b0s

package com.sw3group6.backend.model;

public class TemplateSchedule extends Schedule {

    public void addActivity(Activity activity){
        getActivity().add(activity);
    }

    public void removeActivity(int activityId){
        getActivity().removeIf(activity -> activity.getActivityId() == activityId);
    }

}
