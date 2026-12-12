//https://www.youtube.com/watch?v=G46fjVzQ7BQ&t=4844s 4 min
package com.sw3group6.backend.controller;

import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.model.TemplateBadRequestException;
import com.sw3group6.backend.model.TemplateForm;
import org.apache.coyote.BadRequestException;
import org.springframework.stereotype.Service;

@Service // så spring boot kan bruge den i den anden controller
public class CreateTemplateController {

    public boolean validateRequiredFields(TemplateForm templateForm) {
        if (templateForm.getTitle().isEmpty()) {
            return false;

        }
        if (templateForm.getDescription().isEmpty()) {
            return false;

        }
        if (templateForm.getTheme().isEmpty()) {
            return false;

        }
        if (templateForm.getConferenceName().isEmpty()) {
            return false;

        } //if (templateForm.getTemplateSchedule() == null ||
        //   templateForm.getTemplateSchedule().getActivity() == null ||
        //   templateForm.getTemplateSchedule().getActivity().isEmpty()){
        // return false;
        //}

        return true;
    }

    public Template createTemplate(TemplateForm templateForm) {
        if (!validateRequiredFields(templateForm)) {
            throw new TemplateBadRequestException("Missing requird fields");
        }

        Template template = Template.createTemplate(
                templateForm.getTitle(),
                templateForm.getDescription(),
                templateForm.getTheme(),
                templateForm.getConferenceName(),
                templateForm.getTemplateSchedule()
        );

        return template;
    }

}
