package com.hosting.api.service;

import com.hosting.api.dto.DomainDTO;
import com.hosting.api.entity.*;
import com.hosting.api.exception.BusinessException;
import com.hosting.api.exception.ResourceNotFoundException;
import com.hosting.api.repository.DomainRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DomainService {

    private final DomainRepository    domainRepository;
    private final ClientService       clientService;
    private final HostingPlanService  hostingPlanService;

    // ─── Listar todos ─────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<DomainDTO.Response> findAll() {
        return domainRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // ─── Buscar por ID ────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public DomainDTO.Response findById(Long id) {
        return toResponse(getOrThrow(id));
    }

    // ─── Dominios por cliente ─────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<DomainDTO.Response> findByCliente(Long clienteId) {
        clientService.getOrThrow(clienteId); // valida que el cliente exista
        return domainRepository.findByClienteId(clienteId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    // ─── Crear ────────────────────────────────────────────────────────────────

    @Transactional
    public DomainDTO.Response create(DomainDTO.Request request) {
        validateFechas(request.getFechaRegistro(), request.getFechaExpiracion());

        if (domainRepository.existsByNombreDominio(request.getNombreDominio())) {
            throw new BusinessException("El dominio '" + request.getNombreDominio() + "' ya está registrado.");
        }

        Client      cliente     = clientService.getOrThrow(request.getClienteId());
        // REGLA DE NEGOCIO: plan debe estar activo
        HostingPlan hostingPlan = hostingPlanService.getActiveOrThrow(request.getHostingPlanId());

        Domain domain = Domain.builder()
                .nombreDominio(request.getNombreDominio())
                .fechaRegistro(request.getFechaRegistro())
                .fechaExpiracion(request.getFechaExpiracion())
                .cliente(cliente)
                .hostingPlan(hostingPlan)
                .build();

        return toResponse(domainRepository.save(domain));
    }

    // ─── Actualizar ───────────────────────────────────────────────────────────

    @Transactional
    public DomainDTO.Response update(Long id, DomainDTO.Request request) {
        Domain domain = getOrThrow(id);

        validateFechas(request.getFechaRegistro(), request.getFechaExpiracion());

        if (domainRepository.existsByNombreDominioAndIdNot(request.getNombreDominio(), id)) {
            throw new BusinessException("El dominio '" + request.getNombreDominio() + "' ya está en uso.");
        }

        Client      cliente     = clientService.getOrThrow(request.getClienteId());
        HostingPlan hostingPlan = hostingPlanService.getActiveOrThrow(request.getHostingPlanId());

        domain.setNombreDominio(request.getNombreDominio());
        domain.setFechaRegistro(request.getFechaRegistro());
        domain.setFechaExpiracion(request.getFechaExpiracion());
        domain.setCliente(cliente);
        domain.setHostingPlan(hostingPlan);

        return toResponse(domainRepository.save(domain));
    }

    // ─── Eliminar ─────────────────────────────────────────────────────────────

    @Transactional
    public void delete(Long id) {
        domainRepository.delete(getOrThrow(id));
    }

    // ─── Helpers ─────────────────────────────────────────────────────────────

    private void validateFechas(LocalDate fechaRegistro, LocalDate fechaExpiracion) {
        if (fechaExpiracion != null && !fechaExpiracion.isAfter(LocalDate.now())) {
            throw new BusinessException(
                "La fecha de expiración (" + fechaExpiracion + ") debe ser una fecha futura."
            );
        }
        if (fechaRegistro != null && fechaExpiracion != null
                && !fechaExpiracion.isAfter(fechaRegistro)) {
            throw new BusinessException(
                "La fecha de expiración debe ser posterior a la fecha de registro."
            );
        }
    }

    private Domain getOrThrow(Long id) {
        return domainRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Domain", id));
    }

    private DomainDTO.Response toResponse(Domain d) {
        return DomainDTO.Response.builder()
                .id(d.getId())
                .nombreDominio(d.getNombreDominio())
                .fechaRegistro(d.getFechaRegistro())
                .fechaExpiracion(d.getFechaExpiracion())
                .cliente(hostingPlanService.toResponse(d.getHostingPlan()) != null
                        ? toClientResponse(d.getCliente()) : null)
                .hostingPlan(hostingPlanService.toResponse(d.getHostingPlan()))
                .build();
    }

    private com.hosting.api.dto.ClientDTO.Response toClientResponse(Client c) {
        return com.hosting.api.dto.ClientDTO.Response.builder()
                .id(c.getId())
                .nombre(c.getNombre())
                .email(c.getEmail())
                .telefono(c.getTelefono())
                .build();
    }
}
