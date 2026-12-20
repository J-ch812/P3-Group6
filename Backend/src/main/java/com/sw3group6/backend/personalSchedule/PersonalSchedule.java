//Source: https://www.youtube.com/watch?v=pF2yicu5b0s

package com.sw3group6.backend.personalschedule;

import com.sw3group6.backend.activity.Activity;
import com.sw3group6.backend.schedule.Schedule;

public class PersonalSchedule extends Schedule {

//    public PersonalSchedule(LocalDateTime startDate, LocalDateTime endDate, Set<String> activities) {
//        super(startDate, endDate, activities);
//    }

    public void removeActivity(int activityId) {
        getActivity().removeIf(activity -> activity.getActivityId() == activityId);
    }

    //tilføjer en aktivitet til skemaet
    // synchronized means only one thread can run this method on this schedule at a time.
    public synchronized void addActivity(Activity activity) {
        // Compare IDs rather than Java objects: the same activity can arrive in a new object from another request.
        boolean alreadyAdded = getActivity().stream()
                .anyMatch(existing -> existing.getActivityId() == activity.getActivityId());
        // Keep the existing copy when its ID is already present; otherwise, add it once.
        if (!alreadyAdded) {
            getActivity().add(activity);
        }
    }

    // Send every import through addActivity so all callers use the same duplicate check.
    public void importActivity(Activity activity) {
        addActivity(activity);
    }

    public boolean checkConflict(Activity newActivity) {
        for (Activity activity : getActivity()) {
            if (activity.getActivityId() != newActivity.getActivityId()
                    && newActivity.getStartTime().isBefore(activity.getEndTime())
                    && newActivity.getEndTime().isAfter(activity.getStartTime())) {
                return true;
            }
        }
        return false;
    }
}
