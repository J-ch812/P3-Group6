package com.sw3group6.backend.program;

import com.sw3group6.backend.activity.Activity;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Session {
    private int sessionId;
    private LocalDate sessionDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private String title;
    private String speaker;
    private String room;
    //Conference Id? skal den være connected med conference klassen
    private String conferenceName;
    private List<Activity> activity; //List to store activities
    private String location; // Gemmer lokalet, hvor sessionen finder sted.
}
