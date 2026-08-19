package com.hosting.api.repository;

import com.hosting.api.entity.Domain;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface DomainRepository extends JpaRepository<Domain, Long> {
    List<Domain>     findByClienteId(Long clienteId);
    List<Domain>     findByHostingPlanId(Long hostingPlanId);
    Optional<Domain> findByNombreDominio(String nombreDominio);
    boolean          existsByNombreDominio(String nombreDominio);
    boolean          existsByNombreDominioAndIdNot(String nombreDominio, Long id);
}
