package com.defense.cyberdefensesystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.defense.cyberdefensesystem.model.NetworkEvent;
import org.springframework.stereotype.Repository;

@Repository
public interface NetworkEventRepository extends JpaRepository<NetworkEvent, Long> {
}
