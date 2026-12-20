//https://www.youtube.com/watch?v=G46fjVzQ7BQ&t=4844s 4 min
package com.sw3group6.backend.template;

import org.springframework.stereotype.Service;

@Service // så spring boot kan bruge den i den anden controller
public class CreateTemplateController {

    public boolean validateRequiredFields(TemplateForm templateForm) {
        // A missing form or a missing/blank required value is invalid.
        // isBlank() also rejects values that contain only spaces.
        return templateForm != null
                && hasText(templateForm.getTitle())
                && hasText(templateForm.getDescription())
                && hasText(templateForm.getTheme())
                && hasText(templateForm.getConferenceName());
    }

    private boolean hasText(String value) {
        return value != null && !value.isBlank();
    }

    public Template createTemplate(TemplateForm templateForm) {
        if (!validateRequiredFields(templateForm)) {
            throw new TemplateBadRequestException("Missing or blank required fields");
        }

        return Template.createTemplate(
                templateForm.getTitle(),
                templateForm.getDescription(),
                templateForm.getTheme(),
                templateForm.getConferenceName(),
                templateForm.getTemplateSchedule()
        );
    }
}
