from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pandas as pd
import numpy as np
import pickle
import os

app = FastAPI(
    title="Cyber Threat Detection API",
    description="Machine Learning service to predict network activity anomalies and attack types.",
    version="1.0.0"
)

# Input Pydantic model
class NetworkTrafficInput(BaseModel):
    login_hour: int
    data_transfer_mb: float
    failed_login_attempts: int
    unknown_ip: int
    sensitive_file_access: int
    packet_size: float
    connection_duration: float

    model_config = {
        "json_schema_extra": {
            "example": {
                "login_hour": 14,
                "data_transfer_mb": 2500.50, 
                "failed_login_attempts": 0,
                "unknown_ip": 1,
                "sensitive_file_access": 0,
                "packet_size": 45.0, 
                "connection_duration": 0.5
            }
        }
    }

# Global variables for models and preprocessors
models = {}
preprocessors = {}

@app.on_event("startup")
def load_models():
    """Load models and preprocessors on application startup."""
    try:
        # Load Preprocessors
        with open('scaler.pkl', 'rb') as f:
            preprocessors['scaler'] = pickle.load(f)
        with open('label_encoder.pkl', 'rb') as f:
            preprocessors['label_encoder'] = pickle.load(f)
            
        # Load Machine Learning Models
        with open('rf_model.pkl', 'rb') as f:
            models['rf'] = pickle.load(f)
        with open('svm_model.pkl', 'rb') as f:
            models['svm'] = pickle.load(f)
        with open('iso_model.pkl', 'rb') as f:
            models['iso'] = pickle.load(f)
            
        print("All models and preprocessors loaded successfully!")
    except FileNotFoundError as e:
        print(f"Warning: Model file not found. Ensure .pkl files are in the same directory. ({e})")
    except Exception as e:
        print(f"Error loading models: {e}")

def assess_threat_level(predictions_tuple, is_anomaly):
    """
    Determine threat level based on model consensus and attack severity.
    """
    if not is_anomaly:
        return "LOW"
    
    # Check if multiple models agree it's an attack
    rf_pred, svm_pred, iso_pred = predictions_tuple
    
    # Severe attacks mapping
    severe_attacks = ['ddos', 'data_exfiltration', 'sql_injection']
    
    if rf_pred in severe_attacks or svm_pred in severe_attacks:
        return "CRITICAL"
    elif rf_pred == 'brute_force' or svm_pred == 'brute_force':
        return "HIGH"
    elif iso_pred == -1: # Isolation forest detected anomaly but supervised didn't categorize as severe
        return "MEDIUM"
        
    return "UNKNOWN"

@app.post("/predict")
async def predict_traffic(traffic: NetworkTrafficInput):
    """
    Accepts network traffic data and returns predictions from RF, SVM, and Isolation Forest models.
    """
    if not models or not preprocessors:
        raise HTTPException(status_code=503, detail="Models are not loaded or missing.")
        
    try:
        # 1. Convert input to DataFrame
        input_data = traffic.model_dump()
        expected_cols = ['login_hour', 'data_transfer_mb', 'failed_login_attempts', 
                         'unknown_ip', 'sensitive_file_access', 'packet_size', 
                         'connection_duration']
        df = pd.DataFrame([input_data])[expected_cols]
        
        # 2. Preprocess (Scale)
        scaler = preprocessors['scaler']
        encoder = preprocessors['label_encoder']
        df_scaled = scaler.transform(df)
        
        # 3. Model Predictions
        rf_encoded = models['rf'].predict(df_scaled)
        svm_encoded = models['svm'].predict(df_scaled)
        iso_pred = models['iso'].predict(df_scaled)[0] # Returns 1 (normal) or -1 (anomaly)
        
        # 4. Decode predictions
        rf_label = encoder.inverse_transform(rf_encoded)[0]
        svm_label = encoder.inverse_transform(svm_encoded)[0]
        
        # 5. Determine Anomaly Status
        # We consider it an anomaly if Isolation Forest says so (-1) OR 
        # either of the supervised models predict an attack (not 'normal')
        is_attack_supervised = (rf_label != 'normal') or (svm_label != 'normal')
        is_anomaly = (iso_pred == -1) or is_attack_supervised
        
        # 6. Determine Threat Level
        threat_level = assess_threat_level((rf_label, svm_label, iso_pred), is_anomaly)
        
        # 7. Construct Response
        return {
            "status": "success",
            "predictions": {
                "random_forest_prediction": rf_label,
                "svm_prediction": svm_label,
                "isolation_forest_prediction": "anomaly" if iso_pred == -1 else "normal"
            },
            "assessment": {
                "status": "anomaly" if is_anomaly else "normal",
                "threat_level": threat_level
            },
            "input_features": input_data
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.get("/")
def health_check():
    return {"status": "Cyber Threat Detection ML Service is running."}

# To run the app use:
# uvicorn main:app --reload
