package com.sw3group6.backend.unittesting;

import com.sw3group6.backend.activity.Activity;
import com.sw3group6.backend.template.TemplateSchedule;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;

public class AddActivityTest {

    @Test
    void testAddActivity() {
        TemplateSchedule schedule = new TemplateSchedule();
        schedule.setActivity(new ArrayList<>());
        Activity activity = new Activity();

        schedule.addActivity(activity);

        assertEquals(1, schedule.getActivity().size());
        assertSame(activity, schedule.getActivity().getFirst());
    }
}
