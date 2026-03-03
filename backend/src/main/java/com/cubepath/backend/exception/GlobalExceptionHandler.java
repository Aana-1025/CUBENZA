package com.cubepath.backend.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(Exception.class)
    public Map<String, String> handleException(Exception ex) {

        Map<String, String> error = new HashMap<>();
        error.put("error", ex.getMessage());
        return error;
    }
}