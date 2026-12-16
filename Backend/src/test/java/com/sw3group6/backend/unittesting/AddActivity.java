package com.sw3group6.backend.unittesting;
import com.sw3group6.backend.model.Activity;
import com.sw3group6.backend.model.TemplateSchedule;
import org.junit.jupiter.api.Test;
import java.util.ArrayList;
import static org.junit.jupiter.api.Assertions.*;
public class AddActivity {
    @Test
    void testAddActivity() {
        TemplateSchedule schedule = new TemplateSchedule();
        schedule.setActivity(new ArrayList<>());
        Activity activity = new Activity();
        schedule.addActivity(activity);
        assertEquals(1, schedule.getActivity().size());
        assertSame(activity, schedule.getActivity().get(0));
    }
}