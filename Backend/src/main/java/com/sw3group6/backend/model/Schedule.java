package com.sw3group6.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

//@Document(value = "template") //annotation from MongoDB
@Data
@NoArgsConstructor
@AllArgsConstructor

public abstract class Schedule {

    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private List<Activity> activity = new ArrayList<>(); ; //List to store activities

//    public Schedule(LocalDateTime startDate, LocalDateTime endDate, Set<String> activities){
//        this.startDate = startDate;
//        this.endDate = endDate;
//        this.activities = activities;
//    }
}

