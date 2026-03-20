package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.model.Threat;
import com.defense.cyberdefensesystem.model.TrafficLog;
import com.defense.cyberdefensesystem.repository.ThreatRepository;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class ThreatDetectionEngine {

    private final ThreatRepository threatRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public ThreatDetectionEngine(ThreatRepository threatRepository, SimpMessagingTemplate messagingTemplate) {
        this.threatRepository = threatRepository;
        this.messagingTemplate = messagingTemplate;
    }

    public void analyzeTraffic(TrafficLog log) {
        String threatType = "None";
        String severity = "Low";
        boolean isThreat = false;

        if (log.getConnectionCount() > 400) {
            threatType = "DDoS Attack";
            severity = "Critical";
            isThreat = true;
        } else if ("private".equals(log.getAttackType()) || log.getAttackType().contains("Port Scan")) {
            threatType = "Port Scanning";
            severity = "Medium";
            isThreat = true;
        } else if (log.getPacketSize() > 4000) {
            threatType = "Data Exfiltration";
            severity = "High";
            isThreat = true;
        } else if ("ssh".equals(log.getAttackType()) || log.getAttackType().contains("Brute Force")) {
            threatType = "Brute Force Login";
            severity = "High";
            isThreat = true;
        } else if (log.getAttackType().contains("Botnet")) {
            threatType = "Botnet Activity";
            severity = "Critical";
            isThreat = true;
        }

        if (isThreat) {
            Threat threat = new Threat(
                    log.getSourceIp(),
                    log.getDestinationIp(),
                    threatType,
                    severity,
                    LocalDateTime.now().toString(),
                    "Alert Sent");
            threatRepository.save(threat);
            messagingTemplate.convertAndSend("/topic/alerts", threat);
        }
    }
}
