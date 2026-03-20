package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.dto.MlPredictionRequest;
import com.defense.cyberdefensesystem.dto.MlPredictionResponse;
import com.defense.cyberdefensesystem.model.FileRecord;
import com.defense.cyberdefensesystem.model.MlPredictionResult;
import com.defense.cyberdefensesystem.model.ProtectionAction;
import com.defense.cyberdefensesystem.model.User;
import com.defense.cyberdefensesystem.repository.FileRecordRepository;
import com.defense.cyberdefensesystem.repository.MlPredictionResultRepository;
import com.defense.cyberdefensesystem.repository.ProtectionActionRepository;
import com.defense.cyberdefensesystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class MlIntegrationService {

    // FastAPI URL for the prediction endpoint
    @Value("${ml.api.url:http://localhost:5050/predict}")
    private String mlApiUrl;

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private MlPredictionResultRepository predictionResultRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FileRecordRepository fileRecordRepository;

    @Autowired
    private ProtectionActionRepository protectionActionRepository;

    @Autowired
    private SystemLogService systemLogService;

    public MlPredictionResult processNetworkTraffic(MlPredictionRequest request, String sourceIp, Long userId,
            Long fileId) {

        systemLogService.log("INFO", "Sending traffic to ML Service for analysis: IP " + sourceIp);

        // 1. Send Request to Fast API ML Service
        MlPredictionResponse response;
        try {
            response = restTemplate.postForObject(mlApiUrl, request, MlPredictionResponse.class);
        } catch (Exception e) {
            systemLogService.log("ERROR", "Failed to connect to ML Prediction Service: " + e.getMessage());
            return null;
        }

        if (response == null || response.getAssessment() == null) {
            return null;
        }

        // 2. Map response to Entity
        MlPredictionResult result = new MlPredictionResult();
        result.setSourceIp(sourceIp);
        result.setUserId(userId);

        Map<String, String> predictions = response.getPredictions();
        if (predictions != null) {
            result.setRfPrediction(predictions.get("random_forest_prediction"));
            result.setSvmPrediction(predictions.get("svm_prediction"));
            result.setIsoPrediction(predictions.get("isolation_forest_prediction"));
        }

        String anomalyStatus = response.getAssessment().getStatus();
        String threatLevel = response.getAssessment().getThreat_level();

        result.setPredictionStatus(anomalyStatus);
        result.setThreatLevel(threatLevel);
        result.setTimestamp(LocalDateTime.now());
        result.setDefenseActionTaken("None");

        // 3. Trigger Defenses if anomaly is detected
        if ("anomaly".equalsIgnoreCase(anomalyStatus)) {
            StringBuilder actionsTaken = new StringBuilder();

            // Generate a random threat ID for the action
            String threatId = "ML-T-" + (int) (Math.random() * 90000 + 10000);

            // Block IP (Medium / High / Critical)
            if (threatLevel.equalsIgnoreCase("MEDIUM") || threatLevel.equalsIgnoreCase("HIGH")
                    || threatLevel.equalsIgnoreCase("CRITICAL")) {
                ProtectionAction blockAction = new ProtectionAction();
                blockAction.setThreatId(threatId);
                blockAction.setIpAddress(sourceIp);
                blockAction.setUserId(userId != null ? userId.toString() : "Unknown");
                blockAction.setThreatLevel(threatLevel);
                blockAction.setActionTaken("Block IP Address");
                blockAction.setActionTime(LocalDateTime.now());
                protectionActionRepository.save(blockAction);

                actionsTaken.append("Block IP; ");
                systemLogService.log("CRITICAL",
                        "ML ENGINE BLOCKED IP: " + sourceIp + " | Threat Level: " + threatLevel);
            }

            // Disable User & Lock File (High / Critical)
            if (threatLevel.equalsIgnoreCase("HIGH") || threatLevel.equalsIgnoreCase("CRITICAL")) {

                if (userId != null) {
                    User user = userRepository.findById(userId).orElse(null);
                    if (user != null) {
                        user.setAccountLocked(true);
                        userRepository.save(user);
                        actionsTaken.append("Disable User; ");
                        systemLogService.log("WARNING", "ML ENGINE LOCKED USER ACCOUNT ID: " + userId);
                    }
                }

                if (fileId != null) {
                    FileRecord file = fileRecordRepository.findById(fileId).orElse(null);
                    if (file != null) {
                        file.setLocked(true);
                        fileRecordRepository.save(file);
                        actionsTaken.append("Lock Sensitive File; ");
                        systemLogService.log("WARNING", "ML ENGINE LOCKED SENSITIVE FILE ID: " + fileId);
                    }
                }
            }

            result.setDefenseActionTaken(actionsTaken.length() > 0 ? actionsTaken.toString() : "Log Only");
        }

        // 4. Save result
        return predictionResultRepository.save(result);
    }
}
