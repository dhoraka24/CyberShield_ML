package com.defense.cyberdefensesystem.controller;

import com.defense.cyberdefensesystem.dto.MlPredictionRequest;
import com.defense.cyberdefensesystem.model.MlPredictionResult;
import com.defense.cyberdefensesystem.service.MlIntegrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/network-events")
@CrossOrigin(origins = "*")
public class NetworkEventController {

    @Autowired
    private MlIntegrationService mlIntegrationService;

    @PostMapping("/process")
    public ResponseEntity<MlPredictionResult> processEvent(
            @RequestBody MlPredictionRequest request,
            @RequestParam(required = false, defaultValue = "192.168.1.100") String sourceIp,
            @RequestParam(required = false) Long userId,
            @RequestParam(required = false) Long fileId) {

        MlPredictionResult result = mlIntegrationService.processNetworkTraffic(request, sourceIp, userId, fileId);

        if (result != null) {
            return ResponseEntity.ok(result);
        } else {
            return ResponseEntity.internalServerError().build();
        }
    }
}
