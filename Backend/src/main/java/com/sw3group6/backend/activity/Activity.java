package com.sw3group6.backend.activity;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class Activity {
    private int activityId;
    private LocalDate activityDate;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String title;
    private String conferenceName;
    private String abstractText;
    private List<Author> authors = new ArrayList<>();
    private String type; // An activity has one type, such as Paper, Workshop, or Poster.
    private List<String> theme; // An activity can be associated with multiple themes for filtering.
}
