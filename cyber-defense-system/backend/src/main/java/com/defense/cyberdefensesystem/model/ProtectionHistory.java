package com.defense.cyberdefensesystem.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "protection_history")
public class ProtectionHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String threatId;
    private String userId;
    private String ipAddress;
    private int threatScore;
    private String threatLevel;
    private String protectionAction;
    private String protectionStart;
    private String protectionDuration;
    private String protectionStatus;

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getThreatId() {
        return threatId;
    }

    public void setThreatId(String threatId) {
        this.threatId = threatId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getIpAddress() {
        return ipAddress;
    }

    public void setIpAddress(String ipAddress) {
        this.ipAddress = ipAddress;
    }

    public int getThreatScore() {
        return threatScore;
    }

    public void setThreatScore(int threatScore) {
        this.threatScore = threatScore;
    }

    public String getThreatLevel() {
        return threatLevel;
    }

    public void setThreatLevel(String threatLevel) {
        this.threatLevel = threatLevel;
    }

    public String getProtectionAction() {
        return protectionAction;
    }

    public void setProtectionAction(String protectionAction) {
        this.protectionAction = protectionAction;
    }

    public String getProtectionStart() {
        return protectionStart;
    }

    public void setProtectionStart(String protectionStart) {
        this.protectionStart = protectionStart;
    }

    public String getProtectionDuration() {
        return protectionDuration;
    }

    public void setProtectionDuration(String protectionDuration) {
        this.protectionDuration = protectionDuration;
    }

    public String getProtectionStatus() {
        return protectionStatus;
    }

    public void setProtectionStatus(String protectionStatus) {
        this.protectionStatus = protectionStatus;
    }
}
