package com.sw3group6.backend.apitesting;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class ThemeTemplateTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void testThemeTemplate() throws Exception {
        String requestJson = """
                {
                  "schedule": {
                    "session": [
                      {
                        "sessionId": 20,
                        "numberTalk": 0,
                        "activity": [
                          {
                            "activityId": 101,
                            "title": "Video Games",
                            "theme": ["Games"]
                          },
                          {
                            "activityId": 102,
                            "title": "Biology",
                            "theme": ["Biology"]
                          }
                        ]
                      }
                    ]
                  },
                  "selectedTags": ["Games"]
                }
                """;

        mockMvc.perform(post("/api/v1/tagFilter")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].activityId").value(101))
                .andExpect(jsonPath("$[0].title").value("Video Games"));
    }
}