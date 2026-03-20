package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.model.AttackTimeline;
import com.defense.cyberdefensesystem.repository.AttackTimelineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AttackForensicsService {

    @Autowired
    private AttackTimelineRepository timelineRepository;

    public void recordEvent(String threatId, String description) {
        AttackTimeline event = new AttackTimeline();
        event.setThreatId(threatId);
        event.setEventTime(LocalDateTime.now());
        event.setEventDescription(description);
        timelineRepository.save(event);
    }
}
