//Source: https://www.youtube.com/watch?v=Q0ajO-vqFiw

package com.sw3group6.backend.repository;

import com.sw3group6.backend.program.Conference;
import com.sw3group6.backend.template.Template;
import com.sw3group6.backend.user.User;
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
