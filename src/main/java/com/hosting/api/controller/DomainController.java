package com.hosting.api.controller;

import com.hosting.api.dto.DomainDTO;
import com.hosting.api.service.DomainService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/domains")
@RequiredArgsConstructor
public class DomainController {

    private final DomainService domainService;

    /** GET /api/v1/domains – Todos los dominios */
    @GetMapping
    public ResponseEntity<List<DomainDTO.Response>> getAll() {
        return ResponseEntity.ok(domainService.findAll());
    }

    /** GET /api/v1/domains/{id} – Por ID */
    @GetMapping("/{id}")
    public ResponseEntity<DomainDTO.Response> getById(@PathVariable Long id) {
        return ResponseEntity.ok(domainService.findById(id));
    }

    /** GET /api/v1/domains/client/{clienteId} – Por cliente */
    @GetMapping("/client/{clienteId}")
    public ResponseEntity<List<DomainDTO.Response>> getByCliente(@PathVariable Long clienteId) {
        return ResponseEntity.ok(domainService.findByCliente(clienteId));
    }

    /** POST /api/v1/domains – Crear */
    @PostMapping
    public ResponseEntity<DomainDTO.Response> create(@Valid @RequestBody DomainDTO.Request request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(domainService.create(request));
    }

    /** PUT /api/v1/domains/{id} – Actualizar */
    @PutMapping("/{id}")
    public ResponseEntity<DomainDTO.Response> update(
            @PathVariable Long id,
            @Valid @RequestBody DomainDTO.Request request) {
        return ResponseEntity.ok(domainService.update(id, request));
    }

    /** DELETE /api/v1/domains/{id} – Eliminar */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        domainService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
