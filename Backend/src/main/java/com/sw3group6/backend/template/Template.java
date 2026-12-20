package com.sw3group6.backend.template;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

//@Document(value = "template") //annotation from MongoDB
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Template {


    //@JsonTypeId
    private int templateId;
    private String title;
    private String description;
    private String theme;
    private String conferenceName;
    private String userEmailAddress;
    private TemplateSchedule templateSchedule;

    // Makes an empty template
    public static Template createTemplate(String title, String description, String theme, String conferenceName, TemplateSchedule templateSchedule) {

        Template template = new Template();

        template.setTitle(title);
        template.setDescription(description);
        template.setTheme(theme);
        template.setConferenceName(conferenceName);
        template.setTemplateSchedule(templateSchedule);

        return template;
    }
}
