package com.defense.cyberdefensesystem.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "threat_predictions")
public class MlPredictionResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String sourceIp;
    private Long userId;

    private String rfPrediction;
    private String svmPrediction;
    private String isoPrediction;

    private String predictionStatus;
    private String threatLevel;

    private String defenseActionTaken;
    private LocalDateTime timestamp;

    public MlPredictionResult() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSourceIp() {
        return sourceIp;
    }

    public void setSourceIp(String sourceIp) {
        this.sourceIp = sourceIp;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getRfPrediction() {
        return rfPrediction;
    }

    public void setRfPrediction(String rfPrediction) {
        this.rfPrediction = rfPrediction;
    }

    public String getSvmPrediction() {
        return svmPrediction;
    }

    public void setSvmPrediction(String svmPrediction) {
        this.svmPrediction = svmPrediction;
    }

    public String getIsoPrediction() {
        return isoPrediction;
    }

    public void setIsoPrediction(String isoPrediction) {
        this.isoPrediction = isoPrediction;
    }

    public String getPredictionStatus() {
        return predictionStatus;
    }

    public void setPredictionStatus(String predictionStatus) {
        this.predictionStatus = predictionStatus;
    }

    public String getThreatLevel() {
        return threatLevel;
    }

    public void setThreatLevel(String threatLevel) {
        this.threatLevel = threatLevel;
    }

    public String getDefenseActionTaken() {
        return defenseActionTaken;
    }

    public void setDefenseActionTaken(String defenseActionTaken) {
        this.defenseActionTaken = defenseActionTaken;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}
