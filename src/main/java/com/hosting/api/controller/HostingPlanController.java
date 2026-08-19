package com.hosting.api.controller;

import com.hosting.api.dto.HostingPlanDTO;
import com.hosting.api.service.HostingPlanService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/hosting-plans")
@RequiredArgsConstructor
public class HostingPlanController {

    private final HostingPlanService hostingPlanService;

    /** GET /api/v1/hosting-plans – Todos los planes */
    @GetMapping
    public ResponseEntity<List<HostingPlanDTO.Response>> getAll() {
        return ResponseEntity.ok(hostingPlanService.findAll());
    }

    /** GET /api/v1/hosting-plans/active – Solo planes activos */
    @GetMapping("/active")
    public ResponseEntity<List<HostingPlanDTO.Response>> getActive() {
        return ResponseEntity.ok(hostingPlanService.findAllActive());
    }

    /** GET /api/v1/hosting-plans/{id} – Por ID */
    @GetMapping("/{id}")
    public ResponseEntity<HostingPlanDTO.Response> getById(@PathVariable Long id) {
        return ResponseEntity.ok(hostingPlanService.findById(id));
    }

    /** POST /api/v1/hosting-plans – Crear */
    @PostMapping
    public ResponseEntity<HostingPlanDTO.Response> create(@Valid @RequestBody HostingPlanDTO.Request request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(hostingPlanService.create(request));
    }

    /** PUT /api/v1/hosting-plans/{id} – Actualizar */
    @PutMapping("/{id}")
    public ResponseEntity<HostingPlanDTO.Response> update(
            @PathVariable Long id,
            @Valid @RequestBody HostingPlanDTO.Request request) {
        return ResponseEntity.ok(hostingPlanService.update(id, request));
    }

    /** DELETE /api/v1/hosting-plans/{id} – Eliminar */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        hostingPlanService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
