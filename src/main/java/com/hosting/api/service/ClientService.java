package com.hosting.api.service;

import com.hosting.api.dto.ClientDTO;
import com.hosting.api.entity.Client;
import com.hosting.api.exception.BusinessException;
import com.hosting.api.exception.ResourceNotFoundException;
import com.hosting.api.repository.ClientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClientService {

    private final ClientRepository clientRepository;

    // ─── Listar todos ─────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<ClientDTO.Response> findAll() {
        return clientRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // ─── Buscar por ID ────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public ClientDTO.Response findById(Long id) {
        return toResponse(getOrThrow(id));
    }

    // ─── Crear ────────────────────────────────────────────────────────────────

    @Transactional
    public ClientDTO.Response create(ClientDTO.Request request) {
        if (clientRepository.existsByEmail(request.getEmail())) {
            throw new BusinessException("Ya existe un cliente con el email: " + request.getEmail());
        }
        Client client = Client.builder()
                .nombre(request.getNombre())
                .email(request.getEmail())
                .telefono(request.getTelefono())
                .build();
        return toResponse(clientRepository.save(client));
    }

    // ─── Actualizar ───────────────────────────────────────────────────────────

    @Transactional
    public ClientDTO.Response update(Long id, ClientDTO.Request request) {
        Client client = getOrThrow(id);

        if (clientRepository.existsByEmailAndIdNot(request.getEmail(), id)) {
            throw new BusinessException("El email " + request.getEmail() + " ya está en uso por otro cliente.");
        }

        client.setNombre(request.getNombre());
        client.setEmail(request.getEmail());
        client.setTelefono(request.getTelefono());

        return toResponse(clientRepository.save(client));
    }

    // ─── Eliminar ─────────────────────────────────────────────────────────────

    @Transactional
    public void delete(Long id) {
        Client client = getOrThrow(id);
        clientRepository.delete(client);
    }

    // ─── Helpers ─────────────────────────────────────────────────────────────

    public Client getOrThrow(Long id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cliente", id));
    }

    private ClientDTO.Response toResponse(Client c) {
        return ClientDTO.Response.builder()
                .id(c.getId())
                .nombre(c.getNombre())
                .email(c.getEmail())
                .telefono(c.getTelefono())
                .build();
    }
}
