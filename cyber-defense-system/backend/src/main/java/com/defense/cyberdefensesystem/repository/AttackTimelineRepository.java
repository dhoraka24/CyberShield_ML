package com.defense.cyberdefensesystem.repository;

import com.defense.cyberdefensesystem.model.AttackTimeline;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AttackTimelineRepository extends JpaRepository<AttackTimeline, Long> {
    List<AttackTimeline> findByThreatIdOrderByEventTimeAsc(String threatId);
}
