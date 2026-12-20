//Source: https://www.youtube.com/watch?v=pF2yicu5b0s

package com.sw3group6.backend.template;

import com.sw3group6.backend.activity.Activity;
import com.sw3group6.backend.schedule.Schedule;
import com.sw3group6.backend.program.ProgramSchedule;

public class TemplateSchedule extends Schedule {
    public void addActivity(Activity activity) {
        getActivity().add(activity);
    }

    public void importActivity(Activity activity) {
        addActivity(activity);
    }

    public void removeActivity(int activityId) {
        getActivity().removeIf(activity -> activity.getActivityId() == activityId);
    }

    public void importSchedule(Schedule schedule) {
        for (Activity activity : schedule.getActivity()) {
            importActivity(activity);
        }
    }

    // Program activities belong to sessions, so collect them from each session before importing.
    public void importSchedule(ProgramSchedule programSchedule) {
        for (Activity activity : programSchedule.flattenSessionActivities()) {
            importActivity(activity);
        }
    }
}