package com.hosting.api.controller;

import com.hosting.api.dto.ClientDTO;
import com.hosting.api.service.ClientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/clients")
@RequiredArgsConstructor
public class ClientController {

    private final ClientService clientService;

    /** GET /api/v1/clients – Listar todos */
    @GetMapping
    public ResponseEntity<List<ClientDTO.Response>> getAll() {
        return ResponseEntity.ok(clientService.findAll());
    }

    /** GET /api/v1/clients/{id} – Buscar por ID */
    @GetMapping("/{id}")
    public ResponseEntity<ClientDTO.Response> getById(@PathVariable Long id) {
        return ResponseEntity.ok(clientService.findById(id));
    }

    /** POST /api/v1/clients – Crear */
    @PostMapping
    public ResponseEntity<ClientDTO.Response> create(@Valid @RequestBody ClientDTO.Request request) {
        ClientDTO.Response created = clientService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    /** PUT /api/v1/clients/{id} – Actualizar */
    @PutMapping("/{id}")
    public ResponseEntity<ClientDTO.Response> update(
            @PathVariable Long id,
            @Valid @RequestBody ClientDTO.Request request) {
        return ResponseEntity.ok(clientService.update(id, request));
    }

    /** DELETE /api/v1/clients/{id} – Eliminar */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        clientService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
