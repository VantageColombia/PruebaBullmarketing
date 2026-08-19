package com.hosting.api.repository;

import com.hosting.api.entity.HostingPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HostingPlanRepository extends JpaRepository<HostingPlan, Long> {
    List<HostingPlan> findByActivoTrue();
}
