package com.sw3group6.backend.unittesting;
import com.sw3group6.backend.model.Activity;
import com.sw3group6.backend.model.TemplateSchedule;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
public class RemoveActivity {
    @Test
    void testRemoveActivity() {
        TemplateSchedule schedule = new TemplateSchedule();
        Activity activity1 = new Activity();
        activity1.setActivityId(1);
        Activity activity2 = new Activity();
        activity2.setActivityId(2);
        schedule.addActivity(activity1);
        schedule.addActivity(activity2);
        schedule.removeActivity(1);
        assertEquals(1, schedule.getActivity().size());
        assertEquals(2, schedule.getActivity().get(0).getActivityId());
    }
}