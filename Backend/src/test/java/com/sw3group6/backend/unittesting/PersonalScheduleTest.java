package com.sw3group6.backend.unittesting;

import com.sw3group6.backend.activity.Activity;
import com.sw3group6.backend.personalschedule.PersonalSchedule;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;


class PersonalScheduleTest {

    @Test
    void importingAnActivityTwiceKeepsOnlyOneCopy() {
        PersonalSchedule schedule = new PersonalSchedule();
        Activity activity = new Activity();
        activity.setActivityId(42);
        // Use a separate object with the same ID to model the same activity arriving again.
        Activity duplicate = new Activity();
        duplicate.setActivityId(42);

        schedule.importActivity(activity);
        schedule.importActivity(duplicate);

        // The schedule should contain one entry because activity IDs identify duplicates.
        assertEquals(1, schedule.getActivity().size());
        // The first entry stays in the schedule; the duplicate import does not replace it.
        assertSame(activity, schedule.getActivity().getFirst());
    }
}
