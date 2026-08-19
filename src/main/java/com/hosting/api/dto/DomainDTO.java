package com.hosting.api.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class DomainDTO {

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor
    @Builder
    public static class Request {

        @NotBlank(message = "El nombre de dominio es obligatorio")
        @Size(max = 255, message = "El nombre de dominio no puede superar 255 caracteres")
        @Pattern(
            regexp = "^(?!-)[A-Za-z0-9-]{1,63}(?<!-)(\\.(?!-)[A-Za-z0-9-]{1,63}(?<!-))+$",
            message = "El nombre de dominio no tiene un formato válido"
        )
        private String nombreDominio;

        @NotNull(message = "La fecha de registro es obligatoria")
        private LocalDate fechaRegistro;

        @NotNull(message = "La fecha de expiración es obligatoria")
        @Future(message = "La fecha de expiración debe ser una fecha futura")
        private LocalDate fechaExpiracion;

        @NotNull(message = "El ID del cliente es obligatorio")
        private Long clienteId;

        @NotNull(message = "El ID del plan de hosting es obligatorio")
        private Long hostingPlanId;
    }

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor
    @Builder
    public static class Response {
        private Long                    id;
        private String                  nombreDominio;
        private LocalDate               fechaRegistro;
        private LocalDate               fechaExpiracion;
        private ClientDTO.Response      cliente;
        private HostingPlanDTO.Response hostingPlan;
    }
}
