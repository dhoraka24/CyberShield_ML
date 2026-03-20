from fastapi import FastAPI
from pydantic import BaseModel
import pickle
import numpy as np
import os
import json
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model into memory
base_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(base_dir, 'model.pkl')

try:
    with open(model_path, 'rb') as f:
        data = pickle.load(f)
        model = data["model"]
        model_type = data["type"]
except FileNotFoundError:
    print(f"Model not found at {model_path}. Please run train_model.py first.")
    model = None
    model_type = None

# Input data format expected from Java
class LogData(BaseModel):
    user_id: str
    ip_address: str
    login_attempts: int
    data_transferred_mb: float
    access_level: int
    file_downloads: int

@app.post("/predict")
def predict_anomaly(log: LogData):
    if model is None:
        return {"error": "Model not trained yet."}

    # Prepare features array matching training data
    features = np.array([[log.login_attempts, log.data_transferred_mb, log.access_level, log.file_downloads]])
    
    # Predict (-1 is anomaly/threat, 1 is normal)
    # the new RF and SVM models output (0/1). Only Isolation forest uses (-1/1).
    prediction = model.predict(features)[0]
    
    if model_type == "if":
        is_threat = prediction == -1
        score = model.decision_function(features)[0]
    else:
        is_threat = prediction == 1
        # Random Forest has predict_proba
        if hasattr(model, "predict_proba"):
           proba = model.predict_proba(features)[0]
           score = float(proba[1]) # probability of being an anomaly
        elif hasattr(model, "decision_function"):
           score = model.decision_function(features)[0]
        else:
           score = 0.5
    
    return {
        "status": "HIGH_THREAT" if is_threat else "NORMAL",
        "risk_score": float(score),
        "is_threat": bool(is_threat)
    }

@app.get("/api/models/metrics")
def get_metrics():
    metrics_path = os.path.join(base_dir, 'model_metrics.json')
    if os.path.exists(metrics_path):
        with open(metrics_path, 'r') as f:
            return json.load(f)
    return {"error": "Metrics not found"}

# Run with: uvicorn app:app --port 8000
