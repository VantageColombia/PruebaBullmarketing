package com.hosting.api.service;

import com.hosting.api.dto.HostingPlanDTO;
import com.hosting.api.entity.HostingPlan;
import com.hosting.api.exception.BusinessException;
import com.hosting.api.exception.ResourceNotFoundException;
import com.hosting.api.repository.HostingPlanRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HostingPlanService {

    private final HostingPlanRepository hostingPlanRepository;

    @Transactional(readOnly = true)
    public List<HostingPlanDTO.Response> findAll() {
        return hostingPlanRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<HostingPlanDTO.Response> findAllActive() {
        return hostingPlanRepository.findByActivoTrue()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public HostingPlanDTO.Response findById(Long id) {
        return toResponse(getOrThrow(id));
    }

    @Transactional
    public HostingPlanDTO.Response create(HostingPlanDTO.Request request) {
        HostingPlan plan = HostingPlan.builder()
                .nombre(request.getNombre())
                .precio(request.getPrecio())
                .espacioGB(request.getEspacioGB())
                .activo(request.getActivo())
                .build();
        return toResponse(hostingPlanRepository.save(plan));
    }

    @Transactional
    public HostingPlanDTO.Response update(Long id, HostingPlanDTO.Request request) {
        HostingPlan plan = getOrThrow(id);
        plan.setNombre(request.getNombre());
        plan.setPrecio(request.getPrecio());
        plan.setEspacioGB(request.getEspacioGB());
        plan.setActivo(request.getActivo());
        return toResponse(hostingPlanRepository.save(plan));
    }

    @Transactional
    public void delete(Long id) {
        hostingPlanRepository.delete(getOrThrow(id));
    }

    // ─── Helpers ─────────────────────────────────────────────────────────────

    /** Uso interno: valida que el plan exista y esté activo (regla de negocio) */
    public HostingPlan getActiveOrThrow(Long id) {
        HostingPlan plan = getOrThrow(id);
        if (!plan.getActivo()) {
            throw new BusinessException(
                "No se puede asignar el plan de hosting '" + plan.getNombre() +
                "' porque se encuentra inactivo (activo = false)."
            );
        }
        return plan;
    }

    public HostingPlan getOrThrow(Long id) {
        return hostingPlanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("HostingPlan", id));
    }

    public HostingPlanDTO.Response toResponse(HostingPlan p) {
        return HostingPlanDTO.Response.builder()
                .id(p.getId())
                .nombre(p.getNombre())
                .precio(p.getPrecio())
                .espacioGB(p.getEspacioGB())
                .activo(p.getActivo())
                .build();
    }
}
