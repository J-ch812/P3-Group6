//Source: https://www.youtube.com/watch?v=pF2yicu5b0s

package com.sw3group6.backend.model;

public class PersonalSchedule extends Schedule {

//    public PersonalSchedule(LocalDateTime startDate, LocalDateTime endDate, Set<String> activities) {
//        super(startDate, endDate, activities);
//    }

    public void removeActivity(int activityId){
        getActivity().removeIf(activity -> activity.getActivityId() == activityId);
    }

    //tilføjer en aktivitet til skemaet
    public void addActivity(Activity activity){
        getActivity().add(activity);
    }

    //metode kalde addActivity()
    public void importActivity(Activity activity) {
        addActivity(activity);
    }


}
