package com.sw3group6.backend.integrationtesting;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.boot.test.context.SpringBootTest;

import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;

import org.springframework.http.MediaType;

import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest

@AutoConfigureMockMvc

public class SaveTemplate {

    @Autowired

    private MockMvc mockMvc;

    @Test

    void testSaveTemplate() throws Exception {

        String templateJson = """

                {

                    "title": "Integration Save Template",

                    "description": "Testing template saving",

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

                .andExpect(status().isOk());

        mockMvc.perform(get("/api/v1/UploadedTemplates"))

                .andExpect(status().isOk())

                .andExpect(jsonPath("$[?(@.title == 'Integration Save Template')]")

                        .exists());

    }

}

