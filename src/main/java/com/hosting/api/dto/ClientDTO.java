package com.hosting.api.dto;

import jakarta.validation.constraints.*;
import lombok.*;

public class ClientDTO {

    /** Request: para crear o actualizar un cliente */
    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor
    @Builder
    public static class Request {

        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 120, message = "El nombre no puede superar 120 caracteres")
        private String nombre;

        @NotBlank(message = "El email es obligatorio")
        @Email(message = "El email no tiene un formato válido")
        @Size(max = 200, message = "El email no puede superar 200 caracteres")
        private String email;

        @NotBlank(message = "El teléfono es obligatorio")
        @Pattern(regexp = "^[0-9+\\-\\s]{7,30}$", message = "El teléfono no tiene un formato válido")
        private String telefono;
    }

    /** Response: lo que devuelve la API */
    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor
    @Builder
    public static class Response {
        private Long   id;
        private String nombre;
        private String email;
        private String telefono;
    }
}
