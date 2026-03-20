package com.defense.cyberdefensesystem.controller;

import com.defense.cyberdefensesystem.model.Threat;
import com.defense.cyberdefensesystem.model.TrafficLog;
import com.defense.cyberdefensesystem.repository.ThreatRepository;
import com.defense.cyberdefensesystem.repository.TrafficLogRepository;
import com.defense.cyberdefensesystem.service.ThreatDetectionEngine;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class DefenseController {

    private final ThreatRepository threatRepository;
    private final TrafficLogRepository trafficLogRepository;
    private final ThreatDetectionEngine threatDetectionEngine;

    public DefenseController(ThreatRepository threatRepository, TrafficLogRepository trafficLogRepository,
            ThreatDetectionEngine threatDetectionEngine) {
        this.threatRepository = threatRepository;
        this.trafficLogRepository = trafficLogRepository;
        this.threatDetectionEngine = threatDetectionEngine;
    }

    @GetMapping("/threats")
    public List<Threat> getAllThreats() {
        return threatRepository.findAll();
    }

    @GetMapping("/traffic")
    public List<TrafficLog> getAllTrafficLogs() {
        return trafficLogRepository.findAll();
    }

    @PostMapping("/block-ip")
    public ResponseEntity<String> blockIpAddress(@RequestBody Map<String, String> request) {
        String ipAddress = request.get("ipAddress");
        if (ipAddress == null || ipAddress.isEmpty()) {
            return ResponseEntity.badRequest().body("IP Address is required.");
        }

        // Find all threats originating from this IP and mark them as Blocked
        List<Threat> threats = threatRepository.findAll();
        for (Threat t : threats) {
            if (t.getSourceIp().equals(ipAddress) && !t.getActionTaken().equals("Blocked")) {
                t.setActionTaken("Blocked");
                threatRepository.save(t);
            }
        }

        return ResponseEntity.ok("IP " + ipAddress + " has been successfully blocked.");
    }

    @PostMapping("/analyze")
    public ResponseEntity<String> analyzeManualLog(@RequestBody TrafficLog log) {
        trafficLogRepository.save(log);
        threatDetectionEngine.analyzeTraffic(log);
        return ResponseEntity.ok("Log analyzed and saved successfully.");
    }
}
