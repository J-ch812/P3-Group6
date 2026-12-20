package com.sw3group6.backend.schedule;

import com.sw3group6.backend.activity.Activity;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public abstract class Schedule {
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private List<Activity> activity = new ArrayList<>(); //List to store activities
}


/* --??
Schedule is used as a shared type, so don’t delete it as things stand.
It isn’t empty: it holds the shared startDate,
endDate, and activity fields inherited by both schedule classes.
Also, TemplateSchedule.importSchedule accepts a Schedule parameter,
so it can work with either subclass.
*/
