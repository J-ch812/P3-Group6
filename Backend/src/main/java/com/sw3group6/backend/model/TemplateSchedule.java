//Source: https://www.youtube.com/watch?v=pF2yicu5b0s

package com.sw3group6.backend.model;

public class TemplateSchedule extends Schedule {

    public void addActivity(Activity activity){
        getActivity().add(activity);
    }

    public void importActivity(Activity activity) {
        addActivity(activity);
    }


    public void removeActivity(int activityId){
        getActivity().removeIf(activity -> activity.getActivityId() == activityId);
    }
    public boolean checkConflict(Activity newActivity) {

        for (Activity activity : getActivity()) {

            if ( activity != newActivity

                    && newActivity.getStartTime().isBefore(activity.getEndTime())
                    && newActivity.getEndTime().isAfter(activity.getStartTime())) {


                return true;

            }

        }

        return false;

    }
    public void importSchedule(Schedule schedule){
        for (Activity activity : schedule.getActivity()){
            importActivity(activity);
        }
    }
}





