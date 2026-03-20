package com.defense.cyberdefensesystem.repository;

import com.defense.cyberdefensesystem.model.AttackerProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AttackerProfileRepository extends JpaRepository<AttackerProfile, Long> {
    Optional<AttackerProfile> findByUserIdAndIpAddress(String userId, String ipAddress);
}
