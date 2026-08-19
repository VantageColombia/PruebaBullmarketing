package com.hosting.api.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;

public class HostingPlanDTO {

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor
    @Builder
    public static class Request {

        @NotBlank(message = "El nombre del plan es obligatorio")
        @Size(max = 100, message = "El nombre no puede superar 100 caracteres")
        private String nombre;

        @NotNull(message = "El precio es obligatorio")
        @DecimalMin(value = "0.01", message = "El precio debe ser mayor a 0")
        private BigDecimal precio;

        @NotNull(message = "El espacio en GB es obligatorio")
        @Min(value = 1, message = "El espacio mínimo es 1 GB")
        private Integer espacioGB;

        @NotNull(message = "El campo activo es obligatorio")
        private Boolean activo;
    }

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor
    @Builder
    public static class Response {
        private Long       id;
        private String     nombre;
        private BigDecimal precio;
        private Integer    espacioGB;
        private Boolean    activo;
    }
}
