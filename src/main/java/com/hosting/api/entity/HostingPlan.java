package com.hosting.api.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "hosting_plan")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class HostingPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal precio;

    @Column(name = "espacio_gb", nullable = false)
    private Integer espacioGB;

    @Column(nullable = false)
    private Boolean activo;
}
