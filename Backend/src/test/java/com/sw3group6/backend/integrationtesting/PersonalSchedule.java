package com.sw3group6.backend.integrationtesting;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.boot.test.context.SpringBootTest;

import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;

import org.springframework.http.MediaType;

import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest

@AutoConfigureMockMvc

public class PersonalSchedule {

    @Autowired

    private MockMvc mockMvc;

    @Test

    void testPersonalSchedule() throws Exception {

        String activityJson = """

                {

                    "activityId": 9999,

                    "title": "Integration Test Activity"

                }

                """;

        mockMvc.perform(post("/api/v1/importPersonalActivity")

                        .contentType(MediaType.APPLICATION_JSON)

                        .content(activityJson))

                .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/MyPersonalSchedule"))

                .andExpect(status().isOk())

                .andExpect(jsonPath("$[?(@.activityId == 9999)]")

                        .exists());

    }

}
