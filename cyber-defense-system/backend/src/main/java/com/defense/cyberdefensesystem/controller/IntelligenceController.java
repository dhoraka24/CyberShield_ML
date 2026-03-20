package com.defense.cyberdefensesystem.controller;

import com.defense.cyberdefensesystem.model.*;
import com.defense.cyberdefensesystem.repository.*;
import com.defense.cyberdefensesystem.service.ThreatDetectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/intelligence")
@CrossOrigin(origins = "http://localhost:5173") // Allow React Frontend
public class IntelligenceController {

    @Autowired
    private ThreatDetectionService threatDetectionService;

    @Autowired
    private ThreatAlertRepository threatAlertRepository;

    @Autowired
    private AttackTimelineRepository attackTimelineRepository;

    @Autowired
    private ProtectionActionRepository protectionActionRepository;

    @Autowired
    private SystemLogRepository systemLogRepository;

    @Autowired
    private AttackerProfileRepository attackerProfileRepository;

    // 1. Primary Ingestion Endpoint
    @PostMapping("/analyze")
    public ResponseEntity<ThreatAlert> analyzeEvent(@RequestBody SimulatedActivityEvent log) {
        ThreatAlert result = threatDetectionService.processIncomingEvent(log);
        return ResponseEntity.ok(result);
    }

    // 2. Fetch Latest Threat Alerts
    @GetMapping("/alerts")
    public ResponseEntity<List<ThreatAlert>> getAlerts() {
        return ResponseEntity.ok(threatAlertRepository.findAllByOrderByDetectedTimeDesc());
    }

    // 3. Fetch Cyber Forensics Timeline for a Threat
    @GetMapping("/timeline/{threatId}")
    public ResponseEntity<List<AttackTimeline>> getTimeline(@PathVariable String threatId) {
        return ResponseEntity.ok(attackTimelineRepository.findByThreatIdOrderByEventTimeAsc(threatId));
    }

    // 4. Fetch Protection Actions History
    @GetMapping("/actions")
    public ResponseEntity<List<ProtectionAction>> getActions() {
        return ResponseEntity.ok(protectionActionRepository.findAllByOrderByActionTimeDesc());
    }

    // 5. Fetch Global System Logs
    @GetMapping("/logs")
    public ResponseEntity<List<SystemLog>> getLogs() {
        return ResponseEntity.ok(systemLogRepository.findAllByOrderByLogTimeDesc());
    }

    // 6. Fetch Global Attacker Profiles
    @GetMapping("/profiles")
    public ResponseEntity<List<AttackerProfile>> getProfiles() {
        return ResponseEntity.ok(attackerProfileRepository.findAll());
    }
}
