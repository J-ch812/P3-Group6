//Source: https://www.youtube.com/watch?v=Q0ajO-vqFiw

package com.sw3group6.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ConferenceJsonData {
    private Conference conference;
    private List<Template> template; //List to store templates
    private User user;

}
