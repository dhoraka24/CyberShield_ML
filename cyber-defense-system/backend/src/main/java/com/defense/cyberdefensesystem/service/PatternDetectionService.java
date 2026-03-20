package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.model.SimulatedActivityEvent;
import com.defense.cyberdefensesystem.repository.SimulatedActivityEventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PatternDetectionService {

    @Autowired
    private SimulatedActivityEventRepository SimulatedActivityEventRepository;

    public String detectPattern(SimulatedActivityEvent currentLog) {
        LocalDateTime tenSecondsAgo = currentLog.getLoginTime().minusSeconds(10);
        LocalDateTime oneMinuteAgo = currentLog.getLoginTime().minusMinutes(1);

        // Check Brute Force (Failed logins in last 10 seconds)
        List<SimulatedActivityEvent> recentUserLogs = SimulatedActivityEventRepository.findByUserIdAndLoginTimeAfter(currentLog.getUserId(),
                tenSecondsAgo);
        long authAttempts = recentUserLogs.stream().filter(log -> log.getActionType().contains("Login")).count();
        if (authAttempts >= 3) {
            System.out.println("[🕵️ PATTERN DETECTED] Brute Force Attack signature recognized (" + authAttempts
                    + " attempts in 10s)");
            return "Brute Force Attack";
        }

        // Check Exfiltration
        List<SimulatedActivityEvent> recentExfiltrationLogs = SimulatedActivityEventRepository
                .findByUserIdAndLoginTimeAfter(currentLog.getUserId(), oneMinuteAgo);
        long totalData = recentExfiltrationLogs.stream().mapToLong(SimulatedActivityEvent::getDataTransferSize).sum();
        if (totalData > 2000) {
            System.out.println("[🕵️ PATTERN DETECTED] Massive Data Exfiltration signature recognized (" + totalData
                    + " MB detected)");
            return "Data Exfiltration Attempt";
        }

        // Check Privilege Escalation - (Mocking logic for multiple restricted endpoint
        // hits)
        if (currentLog.getActionType().equals("Access Restricted Config")) {
            System.out
                    .println("[🕵️ PATTERN DETECTED] Privilege Escalation signature recognized on sensitive endpoints");
            return "Privilege Escalation Attempt";
        }

        return null; // No overarching pattern detected
    }
}
