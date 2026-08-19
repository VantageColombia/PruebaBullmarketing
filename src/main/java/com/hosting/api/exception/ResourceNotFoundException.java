package com.hosting.api.exception;

public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String resource, Long id) {
        super(String.format("%s con id %d no fue encontrado.", resource, id));
    }

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
