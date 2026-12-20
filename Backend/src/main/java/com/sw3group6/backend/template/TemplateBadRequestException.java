//https://www.youtube.com/watch?v=G46fjVzQ7BQ&t=4844s 3-4 min

package com.sw3group6.backend.template;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)

public class TemplateBadRequestException extends RuntimeException {
    public TemplateBadRequestException(String message) {
        super(message);
    }
}
