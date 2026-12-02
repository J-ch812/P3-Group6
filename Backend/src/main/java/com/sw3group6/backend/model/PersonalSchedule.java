//Source: https://www.youtube.com/watch?v=pF2yicu5b0s

package com.sw3group6.backend.model;

public class PersonalSchedule extends Schedule {

//    public PersonalSchedule(LocalDateTime startDate, LocalDateTime endDate, Set<String> activities) {
//        super(startDate, endDate, activities);
//    }

    public void addActivity(Activity activity){
        getActivity().add(activity);
    }

    public void removeActivity(int activityId){
        getActivity().removeIf(activity -> activity.getActivityId() == activityId);
    }



}
