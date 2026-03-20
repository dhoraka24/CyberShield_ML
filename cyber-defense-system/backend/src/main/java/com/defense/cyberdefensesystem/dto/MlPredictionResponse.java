package com.defense.cyberdefensesystem.dto;

import java.util.Map;

public class MlPredictionResponse {
    private String status;
    private Map<String, String> predictions;
    private Assessment assessment;
    private Map<String, Object> input_features;

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Map<String, String> getPredictions() {
        return predictions;
    }

    public void setPredictions(Map<String, String> predictions) {
        this.predictions = predictions;
    }

    public Assessment getAssessment() {
        return assessment;
    }

    public void setAssessment(Assessment assessment) {
        this.assessment = assessment;
    }

    public Map<String, Object> getInput_features() {
        return input_features;
    }

    public void setInput_features(Map<String, Object> input_features) {
        this.input_features = input_features;
    }

    public static class Assessment {
        private String status;
        private String threat_level;

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }

        public String getThreat_level() {
            return threat_level;
        }

        public void setThreat_level(String threat_level) {
            this.threat_level = threat_level;
        }
    }
}
