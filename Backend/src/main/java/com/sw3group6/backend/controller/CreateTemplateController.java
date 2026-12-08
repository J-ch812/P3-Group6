package com.sw3group6.backend.controller;

import com.sw3group6.backend.model.Template;
import com.sw3group6.backend.model.TemplateForm;
import org.springframework.stereotype.Service;

@Service // så spring boot kan bruge den i den anden controller
public class CreateTemplateController {


    public boolean validateRequiredFields(TemplateForm templateForm){
        if (templateForm.getTitle() == null ||
            templateForm.getTitle().isEmpty()){
            return false;

        } if (templateForm.getDescription() == null ||
              templateForm.getDescription().isEmpty()){
            return false;

        } if (templateForm.getTheme() == null){
            return false;

        } if (templateForm.getConferenceName() == null){
            return false;

        } if (templateForm.getTemplateSchedule() == null ||
              templateForm.getTemplateSchedule().getActivity() == null ||
              templateForm.getTemplateSchedule().getActivity().isEmpty()){
            return false;
        }
        return true;
    }

    public Template createTemplate(TemplateForm templateForm) {
        if (!validateRequiredFields(templateForm)) {
            return null;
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
