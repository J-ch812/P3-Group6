package com.sw3group6.backend.personalschedule;

import com.sw3group6.backend.activity.Activity;
import com.sw3group6.backend.schedule.Schedule;

public class PersonalSchedule extends Schedule {

    /** Remove every scheduled activity with the supplied ID. */
    public synchronized void removeActivity(int activityId) {
        getActivity().removeIf(activity -> activity.getActivityId() == activityId);
    }

    // synchronized means only one thread can run this method on this schedule at a time.
    /** Add an activity unless an activity with the same ID is already scheduled. */
    public synchronized void addActivity(Activity activity) {
        boolean alreadyAdded = getActivity().stream()
                .anyMatch(existing -> existing.getActivityId() == activity.getActivityId());
        // Keep the existing copy when its ID is already present; otherwise, add it once.
        if (!alreadyAdded) {
            getActivity().add(activity);
        }
    }

    /** Return whether the proposed activity overlaps a different scheduled activity. */
    public synchronized boolean checkConflict(Activity newActivity) {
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
