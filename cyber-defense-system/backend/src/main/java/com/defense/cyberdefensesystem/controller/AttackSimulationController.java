package com.defense.cyberdefensesystem.controller;

import com.defense.cyberdefensesystem.model.MlPredictionResult;
import com.defense.cyberdefensesystem.service.AttackSimulationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/simulate")
@CrossOrigin(origins = "*")
public class AttackSimulationController {

    @Autowired
    private AttackSimulationService attackSimulationService;

    @PostMapping("/sql-injection")
    public ResponseEntity<MlPredictionResult> simulateSqlInjection(
            @RequestParam(required = false, defaultValue = "10.0.0.45") String targetIp) {
        return handleResult(attackSimulationService.simulateSqlInjection(targetIp));
    }

    @PostMapping("/ddos")
    public ResponseEntity<MlPredictionResult> simulateDdos(
            @RequestParam(required = false, defaultValue = "203.0.113.88") String targetIp) {
        return handleResult(attackSimulationService.simulateDdos(targetIp));
    }

    @PostMapping("/brute-force")
    public ResponseEntity<MlPredictionResult> simulateBruteForce(
            @RequestParam(required = false, defaultValue = "198.51.100.12") String targetIp) {
        return handleResult(attackSimulationService.simulateBruteForce(targetIp));
    }

    @PostMapping("/data-exfiltration")
    public ResponseEntity<MlPredictionResult> simulateDataExfiltration(
            @RequestParam(required = false, defaultValue = "10.25.4.199") String targetIp) {
        return handleResult(attackSimulationService.simulateDataExfiltration(targetIp));
    }

    @PostMapping("/normal-traffic")
    public ResponseEntity<MlPredictionResult> simulateNormalTraffic(
            @RequestParam(required = false, defaultValue = "192.168.1.50") String targetIp) {
        return handleResult(attackSimulationService.simulateNormalTraffic(targetIp));
    }

    private ResponseEntity<MlPredictionResult> handleResult(MlPredictionResult result) {
        if (result != null) {
            return ResponseEntity.ok(result);
        } else {
            return ResponseEntity.internalServerError().build();
        }
    }
}
