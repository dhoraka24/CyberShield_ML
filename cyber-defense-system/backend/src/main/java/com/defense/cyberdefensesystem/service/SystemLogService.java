package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.model.SystemLog;
import com.defense.cyberdefensesystem.repository.SystemLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class SystemLogService {

    @Autowired
    private SystemLogRepository logRepository;

    public void log(String level, String message) {
        SystemLog systemLog = new SystemLog();
        systemLog.setLogTime(LocalDateTime.now());
        systemLog.setLogLevel(level);
        systemLog.setMessage(message);
        logRepository.save(systemLog);

        System.out.println("[" + level + "] " + message);
    }
}
