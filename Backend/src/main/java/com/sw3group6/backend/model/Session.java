package com.sw3group6.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

//@Document(value = "template") //annotation from MongoDB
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
    private int numberTalk;
    private List<Activity> activity; //List to store activities

    // Gemmer lokalet, hvor sessionen finder sted.
    private String location;
}
