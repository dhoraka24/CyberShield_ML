package com.defense.cyberdefensesystem.controller;

import com.defense.cyberdefensesystem.model.ProtectionHistory;
import com.defense.cyberdefensesystem.repository.ProtectionHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/protection")
@CrossOrigin(origins = "http://localhost:5173")
public class ProtectionController {

    @Autowired
    private ProtectionHistoryRepository repository;

    @PostMapping("/store")
    public ProtectionHistory storeEvent(@RequestBody ProtectionHistory event) {
        return repository.save(event);
    }

    @GetMapping("/history")
    public List<ProtectionHistory> getHistory() {
        return repository.findAllByOrderByProtectionStartDesc();
    }

    @GetMapping("/history/latest")
    public List<ProtectionHistory> getLatestHistory() {
        return repository.findAllByOrderByProtectionStartDesc().stream().limit(10).collect(Collectors.toList());
    }
}
