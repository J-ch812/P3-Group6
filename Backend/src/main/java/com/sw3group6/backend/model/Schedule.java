package com.sw3group6.backend.model;

import java.time.LocalDateTime;
import java.util.Set;

public abstract class Schedule {

    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private Set<String> activities; //Set vs List (ArrayList?)

//    public Schedule(LocalDateTime startDate, LocalDateTime endDate, Set<String> activities){
//        this.startDate = startDate;
//        this.endDate = endDate;
//        this.activities = activities;
//    }
}
