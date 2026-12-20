package com.sw3group6.backend.program;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

//@Document(value = "template") //annotation from MongoDB
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Conference {
    private int conferenceId;
    private LocalDateTime startDateTime;
    private LocalDateTime endDateTime;
    private String name;
    private String description;
    private String shortName;
    private String fullName;
    private String location;
    private ProgramSchedule programSchedule;

}
