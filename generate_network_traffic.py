import pandas as pd
import numpy as np
import random

def generate_dataset(num_rows=2000):
    np.random.seed(42)
    random.seed(42)
    
    data = []
    
    num_normal = int(num_rows * 0.70)
    num_attack = num_rows - num_normal
    
    # Generate Normal Traffic (70%)
    for _ in range(num_normal):
        data.append({
            'login_hour': np.random.randint(5, 24), # During typical working hours
            'data_transfer_mb': np.random.uniform(5, 500),
            'failed_login_attempts': np.random.choice([0, 1, 2], p=[0.85, 0.10, 0.05]),
            'unknown_ip': np.random.choice([0, 1], p=[0.95, 0.05]),
            'sensitive_file_access': np.random.choice([0, 1], p=[0.98, 0.02]),
            'packet_size': np.random.uniform(50, 800),
            'connection_duration': np.random.uniform(1, 120), # in seconds
            'attack_type': 'normal'
        })
        
    # Distribute the attacks evenly (30%)
    attack_counts = {
        'ddos': num_attack // 4,
        'sql_injection': num_attack // 4,
        'brute_force': num_attack // 4,
        'data_exfiltration': num_attack - 3 * (num_attack // 4)
    }
    
    for attack, count in attack_counts.items():
        for _ in range(count):
            if attack == 'ddos':
                # high requests, very short connection, small packets
                row = {
                    'login_hour': np.random.randint(0, 24),
                    'data_transfer_mb': np.random.uniform(2000, 5000), 
                    'failed_login_attempts': 0,
                    'unknown_ip': 1,
                    'sensitive_file_access': 0,
                    'packet_size': np.random.uniform(20, 60), 
                    'connection_duration': np.random.uniform(0.1, 2),
                    'attack_type': 'ddos'
                }
            elif attack == 'sql_injection':
                # payload in packets, occasional failed logins
                row = {
                    'login_hour': np.random.randint(0, 24),
                    'data_transfer_mb': np.random.uniform(1, 50),
                    'failed_login_attempts': np.random.randint(0, 3),
                    'unknown_ip': np.random.choice([0, 1], p=[0.5, 0.5]),
                    'sensitive_file_access': np.random.choice([0, 1], p=[0.7, 0.3]),
                    'packet_size': np.random.uniform(800, 1500), 
                    'connection_duration': np.random.uniform(1, 30),
                    'attack_type': 'sql_injection'
                }
            elif attack == 'brute_force':
                # Many failed logins, often late at night
                row = {
                    'login_hour': np.random.randint(0, 5), # 0-4
                    'data_transfer_mb': np.random.uniform(5, 100),
                    'failed_login_attempts': np.random.randint(15, 100), 
                    'unknown_ip': 1,
                    'sensitive_file_access': 0,
                    'packet_size': np.random.uniform(100, 300),
                    'connection_duration': np.random.uniform(100, 500),
                    'attack_type': 'brute_force'
                }
            elif attack == 'data_exfiltration':
                # very high data transfer, late at night, sensitive files accessed
                row = {
                    'login_hour': np.random.randint(0, 5), # 0-4
                    'data_transfer_mb': np.random.uniform(1500, 10000), 
                    'failed_login_attempts': 0,
                    'unknown_ip': 1,
                    'sensitive_file_access': 1,
                    'packet_size': np.random.uniform(1000, 1500),
                    'connection_duration': np.random.uniform(300, 3600),
                    'attack_type': 'data_exfiltration'
                }
            data.append(row)
            
    df = pd.DataFrame(data)
    
    # Round numerical data for realism
    df['data_transfer_mb'] = df['data_transfer_mb'].round(2)
    df['packet_size'] = df['packet_size'].round(2)
    df['connection_duration'] = df['connection_duration'].round(2)
    
    # Shuffle the dataset
    df = df.sample(frac=1, random_state=42).reset_index(drop=True)
    
    # Save the dataset
    csv_filename = 'defense_network_dataset.csv'
    df.to_csv(csv_filename, index=False)
    
    print(f"Dataset generated and saved to {csv_filename} ({num_rows} rows)")
    print("\n--- Target Variable Distribution ---")
    print(df['attack_type'].value_counts(normalize=True).mul(100).round(1).astype(str) + '%')
    
    # Show value counts absolutely too
    print("\nAbsolute Counts:")
    print(df['attack_type'].value_counts())
    
    print("\n--- Dataset Statistics ---")
    print(df.describe().round(2))
    
    print("\n--- Sample Rows ---")
    pd.set_option('display.max_columns', None)
    print(df.head())

if __name__ == '__main__':
    generate_dataset()
