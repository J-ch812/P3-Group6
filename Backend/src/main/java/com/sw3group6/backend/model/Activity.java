package com.sw3group6.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.lang.reflect.Array;
import java.time.LocalDate;
import java.time.LocalDateTime;

//@Document(value = "template") //annotation from MongoDB
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Activity {
    private int activityId;
    private LocalDate activityDate;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String title;
    private String speaker;
    private String url;
    private String conferenceName;
    private Array[] tag;
    
    //findSimilarTalks()

}
