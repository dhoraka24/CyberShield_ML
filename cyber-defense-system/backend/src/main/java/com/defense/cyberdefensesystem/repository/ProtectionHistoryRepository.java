package com.defense.cyberdefensesystem.repository;

import com.defense.cyberdefensesystem.model.ProtectionHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProtectionHistoryRepository extends JpaRepository<ProtectionHistory, Long> {
    List<ProtectionHistory> findAllByOrderByProtectionStartDesc();
}
