package com.sw3group6.backend.templatescheduletest;

//import com.sw3group6.backend.model.Activity;

import com.sw3group6.backend.model.TemplateSchedule;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.ArrayList;

import static org.junit.jupiter.api.Assertions.*;
/// public class CheckConflicts {
///
/// @Test void testCheckConflict() {
///      TemplateSchedule schedule = new TemplateSchedule();

///     schedule.setActivity(new ArrayList<>());
///     Activity activity1 = new Activity();
///     activity1.setStartTime(
///              LocalDateTime.of(2026, 12, 2, 10, 0));
///    activity1.setEndTime(
///             LocalDateTime.of(2026, 12, 2, 11, 0));
///     schedule.addActivity(activity1);

///     Activity activity2 = new Activity();
///     activity2.setStartTime(
///             LocalDateTime.of(2026, 12, 2, 10, 30));
///     activity2.setEndTime(
///             LocalDateTime.of(2026, 12, 2, 11, 30));
///     assertTrue(schedule.checkConflict(activity2));


///  }
///}
