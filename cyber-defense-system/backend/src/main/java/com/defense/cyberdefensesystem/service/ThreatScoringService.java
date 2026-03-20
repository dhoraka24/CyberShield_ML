package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.model.SimulatedActivityEvent;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;
import java.util.Map;
import java.util.HashMap;

@Service
public class ThreatScoringService {

    private final RestTemplate restTemplate = new RestTemplate();
    private final String AI_ENGINE_URL = "http://localhost:8000/predict";

    public int calculateThreatScore(SimulatedActivityEvent log, boolean isSuspiciousPattern) {
        int score = 0;

        // 1. Ask Python AI Engine for ML Risk Prediction
        try {
            Map<String, Object> request = new HashMap<>();
            request.put("user_id", log.getUserId());
            request.put("ip_address", log.getIpAddress());
            // Map our log data to the AI features format:
            request.put("login_attempts", log.getActionType().contains("Login") ? 3 : 1);
            request.put("data_transferred_mb", log.getDataTransferSize());
            request.put("access_level", log.getActionType().contains("Admin") ? 2 : 1);
            request.put("file_downloads", log.getActionType().contains("Download") ? 5 : 0);

            // We use a paramaterized type to avoid raw type warnings
            org.springframework.core.ParameterizedTypeReference<Map<String, Object>> responseType = new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {
            };

            org.springframework.http.RequestEntity<Map<String, Object>> reqEntity = org.springframework.http.RequestEntity
                    .post(new java.net.URI(AI_ENGINE_URL)).body(request);

            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(reqEntity, responseType);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map<String, Object> body = response.getBody();
                if (body != null) {
                    Boolean isThreat = (Boolean) body.get("is_threat");
                    if (Boolean.TRUE.equals(isThreat)) {
                        System.out.println("[🤖 AI PREDICTION] Python Anomaly Model flagged this event! (+40 Risk)");
                        score += 40;
                    } else {
                        System.out.println("[🤖 AI PREDICTION] Python Model evaluated event as Normal.");
                    }
                }
            }
        } catch (Exception e) {
            System.err.println("[🤖 AI PREDICTION] Error contacting Python AI Engine: " + e.getMessage());
        }

        // Base Rules
        if (isSuspiciousPattern) {
            score += 35; // Pattern matching adds high risk
        }

        // Rule 1: Midnight Login
        int hour = log.getLoginTime().getHour();
        if (hour >= 0 && hour <= 4) {
            score += 30;
        }

        // Rule 2: Unknown IP Simulation (for demo purposes)
        if (log.getIpAddress().startsWith("192.168.100") || log.getIpAddress().startsWith("10.0.0")) {
            score += 25;
        }

        // Rule 3: Data Exfiltration
        if (log.getDataTransferSize() > 1000) {
            score += 40;
        } else if (log.getDataTransferSize() > 500) {
            score += 20;
        }

        // Rule 4: Action Type Weights
        switch (log.getActionType()) {
            case "SQL Injection":
            case "Zero-Day Exploit":
                score += 50;
                break;
            case "Brute Force":
                score += 30;
                break;
            case "Data Exfiltration Attempt":
                score += 45;
                break;
            case "Privilege Escalation Attempt":
                score += 60;
                break;
        }

        return Math.min(score, 100); // Max score 100
    }

    public String determineThreatLevel(int score) {
        if (score < 40)
            return "LOW";
        if (score <= 70)
            return "MEDIUM";
        return "HIGH";
    }
}
