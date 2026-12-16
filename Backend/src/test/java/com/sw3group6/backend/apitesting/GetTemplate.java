package com.sw3group6.backend.apitesting;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.boot.test.context.SpringBootTest;

import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;

import org.springframework.test.web.servlet.MockMvc;

import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.jayway.jsonpath.JsonPath;

@SpringBootTest

@AutoConfigureMockMvc

public class GetTemplate {

    @Autowired

    private MockMvc mockMvc;

    @Test

    void testGetTemplate() throws Exception {

        MvcResult result = mockMvc.perform(get("/api/v1/AllTemplates"))

                .andExpect(status().isOk())

                .andExpect(jsonPath("$[0].templateId").exists())

                .andReturn();

        Integer templateId = JsonPath.read(

                result.getResponse().getContentAsString(),

                "$[0].templateId"

        );

        mockMvc.perform(get("/api/v1/AllTemplates/" + templateId))

                .andExpect(status().isOk())

                .andExpect(jsonPath("$.templateId").value(templateId));

    }

}
