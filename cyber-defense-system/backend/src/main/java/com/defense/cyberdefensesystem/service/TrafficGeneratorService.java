package com.defense.cyberdefensesystem.service;

import com.defense.cyberdefensesystem.model.TrafficLog;
import com.defense.cyberdefensesystem.repository.TrafficLogRepository;
import org.springframework.core.io.ClassPathResource;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

@Service
@EnableScheduling
public class TrafficGeneratorService {

    private final TrafficLogRepository trafficLogRepository;
    private final SimpMessagingTemplate messagingTemplate;
    private final ThreatDetectionEngine detectionEngine;

    private List<String[]> dataset = new ArrayList<>();
    private int currentIndex = 1; // skip header

    public TrafficGeneratorService(TrafficLogRepository trafficLogRepository, SimpMessagingTemplate messagingTemplate,
            ThreatDetectionEngine detectionEngine) {
        this.trafficLogRepository = trafficLogRepository;
        this.messagingTemplate = messagingTemplate;
        this.detectionEngine = detectionEngine;
        loadDataset();
    }

    private void loadDataset() {
        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(new ClassPathResource("dataset.csv").getInputStream()))) {
            String line;
            while ((line = reader.readLine()) != null) {
                dataset.add(line.split(","));
            }
        } catch (Exception e) {
            System.err.println("Failed to load dataset: " + e.getMessage());
        }
    }

    // @Scheduled(fixedRate = 1000) // Disabled automatic streaming
    public void streamTraffic() {
        if (dataset.isEmpty() || currentIndex >= dataset.size()) {
            currentIndex = 1; // loop back
            if (dataset.isEmpty())
                return;
        }

        String[] row = dataset.get(currentIndex++);
        // timestamp, source_ip, destination_ip, protocol, packet_size,
        // connection_count, service, flag, attack_type
        if (row.length < 9)
            return;

        TrafficLog log = new TrafficLog(
                row[0],
                row[1],
                row[2],
                row[3],
                Integer.parseInt(row[4]),
                Integer.parseInt(row[5]),
                row[8] // using attack_type field directly for simulation purposes, detection acts on
                       // it or fields
        );

        // Save to DB
        trafficLogRepository.save(log);

        // Send to Frontend via WebSocket
        messagingTemplate.convertAndSend("/topic/traffic", log);

        // Analyze for threats
        detectionEngine.analyzeTraffic(log);
    }
}
