package com.defense.cyberdefensesystem.repository;

import com.defense.cyberdefensesystem.model.SimulatedActivityEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SimulatedActivityEventRepository extends JpaRepository<SimulatedActivityEvent, Long> {
    List<SimulatedActivityEvent> findByUserIdAndLoginTimeAfter(String userId, LocalDateTime time);

    List<SimulatedActivityEvent> findByIpAddressAndLoginTimeAfter(String ipAddress, LocalDateTime time);
}
