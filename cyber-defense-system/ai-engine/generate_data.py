import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta
import os

def generate_network_logs(num_records=1500):
    np.random.seed(42)
    random.seed(42)
    
    start_time = datetime(2026, 3, 1, 0, 0, 0)
    
    data = []
    
    # Generate Normal Traffic (approx 80%)
    num_normal = int(num_records * 0.8)
    for i in range(num_normal):
        timestamp = start_time + timedelta(minutes=random.randint(1, 10000))
        user_id = f"U{random.randint(100, 999)}"
        ip_address = f"192.168.1.{random.randint(10, 250)}"
        login_attempts = random.randint(1, 4)
        data_transferred_mb = round(random.uniform(0.1, 50.0), 2)
        access_level = random.randint(1, 3) # 1: User, 2: Manager, 3: Admin
        file_downloads = random.randint(0, 5)
        is_anomaly = 0
        
        data.append([
            timestamp.isoformat() + "Z", 
            user_id, 
            ip_address, 
            login_attempts, 
            data_transferred_mb, 
            access_level, 
            file_downloads, 
            is_anomaly
        ])
    
    # Generate Anomalous Traffic (approx 20%)
    num_anomalies = num_records - num_normal
    for i in range(num_anomalies):
        timestamp = start_time + timedelta(minutes=random.randint(1, 10000))
        user_id = f"U{random.randint(100, 999)}"
        
        # Anomalies might come from external IPs or weird internal ones in some scenarios
        if random.random() > 0.5:
            ip_address = f"{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}.{random.randint(1, 255)}"
        else:
            ip_address = f"192.168.1.{random.randint(10, 250)}"
            
        # Anomalous behavior patterns
        anomaly_type = random.choice(["brute_force", "data_exfiltration", "unauthorized_access"])
        
        if anomaly_type == "brute_force":
            login_attempts = random.randint(10, 50)
            data_transferred_mb = round(random.uniform(0.1, 5.0), 2)
            access_level = 1
            file_downloads = 0
        elif anomaly_type == "data_exfiltration":
            login_attempts = random.randint(1, 3)
            data_transferred_mb = round(random.uniform(1000.0, 10000.0), 2)
            access_level = random.randint(1, 2)
            file_downloads = random.randint(50, 200)
        else: # unauthorized_access
            login_attempts = random.randint(5, 15)
            data_transferred_mb = round(random.uniform(100.0, 500.0), 2)
            access_level = 1
            file_downloads = random.randint(10, 30)
            
        is_anomaly = 1
        
        data.append([
            timestamp.isoformat() + "Z", 
            user_id, 
            ip_address, 
            login_attempts, 
            data_transferred_mb, 
            access_level, 
            file_downloads, 
            is_anomaly
        ])
        
    df = pd.DataFrame(data, columns=[
        "timestamp", "user_id", "ip_address", "login_attempts", 
        "data_transferred_mb", "access_level", "file_downloads", "is_anomaly"
    ])
    
    # Sort chronologically
    df['timestamp'] = pd.to_datetime(df['timestamp'])
    df = df.sort_values('timestamp')
    df['timestamp'] = df['timestamp'].dt.strftime('%Y-%m-%dT%H:%M:%SZ')
    
    base_dir = os.path.dirname(os.path.abspath(__file__))
    output_path = os.path.join(base_dir, 'data', 'network_logs.csv')
    
    df.to_csv(output_path, index=False)
    print(f"Generated {len(df)} records. Saved to {output_path}")

if __name__ == "__main__":
    generate_network_logs(1500)
