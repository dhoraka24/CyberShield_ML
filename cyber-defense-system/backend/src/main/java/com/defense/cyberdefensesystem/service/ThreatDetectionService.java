package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.model.SimulatedActivityEvent;
import com.defense.cyberdefensesystem.model.AttackerProfile;
import com.defense.cyberdefensesystem.model.ThreatAlert;
import com.defense.cyberdefensesystem.repository.SimulatedActivityEventRepository;
import com.defense.cyberdefensesystem.repository.AttackerProfileRepository;
import com.defense.cyberdefensesystem.repository.ThreatAlertRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class ThreatDetectionService {

    @Autowired
    private SimulatedActivityEventRepository SimulatedActivityEventRepository;

    @Autowired
    private ThreatAlertRepository threatAlertRepository;

    @Autowired
    private AttackerProfileRepository attackerProfileRepository;

    @Autowired
    private PatternDetectionService patternDetectionService;

    @Autowired
    private ThreatScoringService threatScoringService;

    @Autowired
    private ProtectionEngineService protectionEngineService;

    @Autowired
    private AttackForensicsService attackForensicsService;

    @Autowired
    private SystemLogService systemLogService;

    public ThreatAlert processIncomingEvent(SimulatedActivityEvent log) {
        System.out.println("\n===================================================================");
        System.out.println("[📡 INTELLIGENCE ENGINE] NEW EVENT INTERCEPTED FROM NETWORK");
        System.out.println("   --> Target User: " + log.getUserId());
        System.out.println("   --> Source IP:   " + log.getIpAddress());
        System.out.println("   --> Action Type: " + log.getActionType());
        System.out.println("===================================================================");

        // 1. Save Raw Log
        if (log.getLoginTime() == null) {
            log.setLoginTime(LocalDateTime.now());
        }
        SimulatedActivityEventRepository.save(log);

        String threatId = "T-" + (int) (Math.random() * 90000 + 10000); // Generate ID
        attackForensicsService.recordEvent(threatId, "Attack payload detected from " + log.getIpAddress());

        // 2. Pattern Detection
        String detectedPattern = patternDetectionService.detectPattern(log);
        boolean isSuspiciousPattern = detectedPattern != null;

        if (isSuspiciousPattern) {
            log.setActionType(detectedPattern); // Override action type if a broader pattern matches
            attackForensicsService.recordEvent(threatId, "Cyber pattern recognition flagged: " + detectedPattern);
        }

        // 3. Threat Scoring
        System.out.println("\n[🧠 SCORING] Starting threat metric analysis...");
        int score = threatScoringService.calculateThreatScore(log, isSuspiciousPattern);
        String level = threatScoringService.determineThreatLevel(score);
        System.out.println("[🧠 SCORING] Final Calculated Score: " + score + "/100 [" + level + " THREAT]");
        attackForensicsService.recordEvent(threatId, "Threat Score calculated: " + score + " [" + level + "]");

        // 4. Update Profile
        AttackerProfile profile = attackerProfileRepository
                .findByUserIdAndIpAddress(log.getUserId(), log.getIpAddress())
                .orElse(new AttackerProfile());

        profile.setUserId(log.getUserId());
        profile.setIpAddress(log.getIpAddress());
        profile.setLastAttackType(log.getActionType());
        profile.setThreatScore(Math.max(profile.getThreatScore(), score)); // keep highest
        profile.setThreatLevel(level);
        profile.setStatus("HIGH".equals(level) ? "Blocked" : "Monitoring");
        attackerProfileRepository.save(profile);

        // 5. Threat Alert Generation
        ThreatAlert alert = new ThreatAlert();
        alert.setThreatId(threatId);
        alert.setUserId(log.getUserId());
        alert.setIpAddress(log.getIpAddress());
        alert.setAttackType(log.getActionType());
        alert.setThreatScore(score);
        alert.setThreatLevel(level);
        alert.setDetectedTime(LocalDateTime.now());
        threatAlertRepository.save(alert);

        // 6. Execute Protection
        protectionEngineService.executeProtection(log, alert);

        return alert;
    }
}
