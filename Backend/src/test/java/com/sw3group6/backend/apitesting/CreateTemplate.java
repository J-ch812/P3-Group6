package com.sw3group6.backend.apitesting;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.boot.test.context.SpringBootTest;

import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;

import org.springframework.http.MediaType;

import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest

@AutoConfigureMockMvc

public class CreateTemplate {

    @Autowired

    private MockMvc mockMvc;

    @Test

    void testCreateTemplate() throws Exception {

        String templateJson = """

                {

                    "title": "API Test Template",

                    "description": "Testing template creation",

                    "theme": "Games",

                    "conferenceName": "CHI 2026",

                    "templateSchedule": {

                        "activity": []

                    }

                }

                """;

        mockMvc.perform(post("/api/v1/createTemplate")

                        .contentType(MediaType.APPLICATION_JSON)

                        .content(templateJson))

                .andExpect(status().isOk())

                .andExpect(jsonPath("$.title").value("API Test Template"));

    }

}
