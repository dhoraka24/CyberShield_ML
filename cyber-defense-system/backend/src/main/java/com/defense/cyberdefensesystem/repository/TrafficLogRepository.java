package com.defense.cyberdefensesystem.repository;

import com.defense.cyberdefensesystem.model.TrafficLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TrafficLogRepository extends JpaRepository<TrafficLog, Long> {
}
