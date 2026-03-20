package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.model.SimulatedActivityEvent;
import com.defense.cyberdefensesystem.model.ProtectionAction;
import com.defense.cyberdefensesystem.model.ThreatAlert;
import com.defense.cyberdefensesystem.repository.ProtectionActionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class ProtectionEngineService {

    @Autowired
    private ProtectionActionRepository protectionActionRepository;

    @Autowired
    private SystemLogService systemLogService;

    @Autowired
    private AttackForensicsService attackForensicsService;

    public void executeProtection(SimulatedActivityEvent log, ThreatAlert alert) {
        String level = alert.getThreatLevel();
        String threatId = alert.getThreatId();

        System.out.println("\n[🛡️ DEFENSE SYSTEM] Initiating Automated Protection Protocol...");
        System.out.println("[🛡️ DEFENSE SYSTEM] Targeted Threat ID: " + threatId + " | Level: " + level);

        systemLogService.log("INFO", "Evaluating Protection Layer Rules for Threat " + threatId);

        if ("LOW".equals(level)) {
            executeAction(threatId, log, level, "Log Activity", "Monitoring Threat");

        } else if ("MEDIUM".equals(level)) {
            executeAction(threatId, log, level, "Restrict Sensitive Files", "User access limited");
            executeAction(threatId, log, level, "Increase Monitoring", "Telemetry collection boosted");
            systemLogService.log("WARNING", "Medium Threat Actions Deployed against " + log.getUserId());

        } else if ("HIGH".equals(level)) {
            executeAction(threatId, log, level, "Block IP Address", "Firewall rules updated for " + log.getIpAddress());
            executeAction(threatId, log, level, "Disable User Account", "Account " + log.getUserId() + " locked");
            executeAction(threatId, log, level, "Activate Automated Defense", "Full lockdown initiated");
            systemLogService.log("CRITICAL", "HIGH THREAT RESPONSE: IP " + log.getIpAddress() + " Blocked.");
        }
    }

    private void executeAction(String threatId, SimulatedActivityEvent log, String level, String actionName,
            String forensicsDesc) {
        System.out.println("   [⚡ ACTION DEPLOYED] => " + actionName + " (" + forensicsDesc + ")");
        ProtectionAction action = new ProtectionAction();
        action.setThreatId(threatId);
        action.setUserId(log.getUserId());
        action.setIpAddress(log.getIpAddress());
        action.setThreatLevel(level);
        action.setActionTaken(actionName);
        action.setActionTime(LocalDateTime.now());

        protectionActionRepository.save(action);
        attackForensicsService.recordEvent(threatId, forensicsDesc);
    }
}
