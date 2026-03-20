package com.defense.cyberdefensesystem.repository;

import com.defense.cyberdefensesystem.model.ThreatAlert;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ThreatAlertRepository extends JpaRepository<ThreatAlert, Long> {
    List<ThreatAlert> findAllByOrderByDetectedTimeDesc();
}
