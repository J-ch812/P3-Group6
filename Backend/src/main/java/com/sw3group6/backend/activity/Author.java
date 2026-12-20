package com.sw3group6.backend.activity;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Author {
    private String name;
    private String university;
    private String location;

}