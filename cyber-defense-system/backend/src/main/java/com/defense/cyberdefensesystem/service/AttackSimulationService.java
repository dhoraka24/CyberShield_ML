package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.dto.MlPredictionRequest;
import com.defense.cyberdefensesystem.model.MlPredictionResult;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Random;

@Service
public class AttackSimulationService {

    @Autowired
    private MlIntegrationService mlIntegrationService;

    @Autowired
    private SystemLogService systemLogService;

    private final Random random = new Random();

    public MlPredictionResult simulateSqlInjection(String targetIp) {
        systemLogService.log("INFO", "[SIMULATION] Initiating SQL Injection attack against IP: " + targetIp);

        MlPredictionRequest payload = createBasePayload();
        // SQL Injection Profile: Specific packet sizes, high sensitive file access,
        // failed logins while probing
        payload.setLogin_hour(random.nextInt(24));
        payload.setData_transfer_mb(random.nextDouble() * 50); // Low data transfer initially
        payload.setFailed_login_attempts(random.nextInt(5) + 5); // Some failed attempts to probe auth bypass
        payload.setUnknown_ip(1); // Usually an unknown IP
        payload.setSensitive_file_access(random.nextInt(3) + 2); // Accessing db config/user files
        payload.setPacket_size(random.nextDouble() * 1500 + 500); // Varied payload size with SQL strings
        payload.setConnection_duration(random.nextDouble() * 30); // Short bursts

        return executeSimulation(payload, targetIp, "SQL Injection");
    }

    public MlPredictionResult simulateDdos(String targetIp) {
        systemLogService.log("INFO", "[SIMULATION] Initiating DDoS attack against IP: " + targetIp);

        MlPredictionRequest payload = createBasePayload();
        // DDoS Profile: Massive data transfer, extreme connection duration, huge packet
        // size
        payload.setLogin_hour(random.nextInt(24));
        payload.setData_transfer_mb(random.nextDouble() * 5000 + 1000); // 1-6 GB data transfer
        payload.setFailed_login_attempts(0); // Not trying to login
        payload.setUnknown_ip(1); // Botnet IPs
        payload.setSensitive_file_access(0); // Just overwhelming the pipe
        payload.setPacket_size(random.nextDouble() * 9000 + 6000); // Max MTU jumbo frames
        payload.setConnection_duration(random.nextDouble() * 3600 + 1000); // Hours long connections

        return executeSimulation(payload, targetIp, "DDoS");
    }

    public MlPredictionResult simulateBruteForce(String targetIp) {
        systemLogService.log("INFO", "[SIMULATION] Initiating Brute Force login attack against IP: " + targetIp);

        MlPredictionRequest payload = createBasePayload();
        // Brute Force Profile: High failed logins
        payload.setLogin_hour(random.nextInt(5)); // Often at night (0-4 AM)
        payload.setData_transfer_mb(random.nextDouble() * 10); // Very low data transfer
        payload.setFailed_login_attempts(random.nextInt(50) + 20); // 20-70 failed attempts
        payload.setUnknown_ip(1);
        payload.setSensitive_file_access(0);
        payload.setPacket_size(random.nextDouble() * 200 + 50); // Small auth packets
        payload.setConnection_duration(random.nextDouble() * 120 + 30); // Constant reconnecting

        return executeSimulation(payload, targetIp, "Brute Force");
    }

    public MlPredictionResult simulateDataExfiltration(String targetIp) {
        systemLogService.log("INFO", "[SIMULATION] Initiating Data Exfiltration attack against IP: " + targetIp);

        MlPredictionRequest payload = createBasePayload();
        // Exfiltration Profile: Large data transfer to unknown IP after accessing
        // sensitive files
        payload.setLogin_hour(random.nextInt(24));
        payload.setData_transfer_mb(random.nextDouble() * 1000 + 500); // 500MB - 1.5GB stolen
        payload.setFailed_login_attempts(0); // Compromised account, no failures
        payload.setUnknown_ip(1); // Exfiltrating to external server
        payload.setSensitive_file_access(random.nextInt(5) + 5); // 5-10 sensitive files accessed
        payload.setPacket_size(random.nextDouble() * 1500 + 1000); // Large steady chunks
        payload.setConnection_duration(random.nextDouble() * 600 + 100); // 10 mins steady transmission

        return executeSimulation(payload, targetIp, "Data Exfiltration");
    }

    // Normal traffic to contrast
    public MlPredictionResult simulateNormalTraffic(String targetIp) {
        systemLogService.log("INFO", "[SIMULATION] Generating Normal network traffic from IP: " + targetIp);

        MlPredictionRequest payload = createBasePayload();
        // Normal Profile
        payload.setLogin_hour(random.nextInt(12) + 8); // Business hours
        payload.setData_transfer_mb(random.nextDouble() * 100);
        payload.setFailed_login_attempts(0); // Occasionally 1-2, but mostly 0
        payload.setUnknown_ip(0); // Known corporate IP
        payload.setSensitive_file_access(0);
        payload.setPacket_size(random.nextDouble() * 1000 + 200);
        payload.setConnection_duration(random.nextDouble() * 60 + 5);

        return executeSimulation(payload, targetIp, "Normal Traffic");
    }

    private MlPredictionRequest createBasePayload() {
        return new MlPredictionRequest();
    }

    private MlPredictionResult executeSimulation(MlPredictionRequest payload, String targetIp, String simulationType) {
        // Send to ML Integration Engine
        // Hardcoding userId=1L and fileId=5L for simulation context linking
        MlPredictionResult result = mlIntegrationService.processNetworkTraffic(payload, targetIp, 1L, 5L);

        if (result != null) {
            systemLogService.log("INFO",
                    "[1/3] " + simulationType + " Simulation complete. ML Engine evaluated Payload.");
            systemLogService.log("INFO", "[2/3] Anomaly Assessment: " + result.getPredictionStatus().toUpperCase()
                    + " | Threat Level: " + result.getThreatLevel());
            systemLogService.log("INFO", "[3/3] Deployed Defense Subroutines: " + result.getDefenseActionTaken());
        } else {
            systemLogService.log("ERROR", "Simulation failed. Could not reach ML Engine.");
        }

        return result;
    }
}
