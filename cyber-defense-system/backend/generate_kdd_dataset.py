import csv
import random
from datetime import datetime, timedelta
import os

def generate_kdd_dataset(num_records=1500):
    random.seed(42)
    start_time = datetime(2026, 3, 1, 0, 0, 0)
    
    # Target directory
    base_dir = os.path.dirname(os.path.abspath(__file__))
    res_dir = os.path.join(base_dir, 'src', 'main', 'resources')
    os.makedirs(res_dir, exist_ok=True)
    output_path = os.path.join(res_dir, 'dataset.csv')
    
    protocols = ['TCP', 'UDP', 'ICMP']
    services = ['http', 'ftp', 'smtp', 'ssh', 'dns', 'pop3']
    flags = ['SF', 'S0', 'REJ', 'RSTO', 'RSTR', 'SH']
    attack_types = ['Normal', 'DDoS', 'Port Scan', 'Brute Force', 'Data Exfiltration', 'Botnet Activity']
    
    with open(output_path, 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['timestamp', 'source_ip', 'destination_ip', 'protocol', 'packet_size', 'connection_count', 'service', 'flag', 'attack_type'])
        
        for i in range(num_records):
            timestamp = (start_time + timedelta(seconds=i*2)).strftime('%Y-%m-%dT%H:%M:%SZ')
            
            # Decide attack type based on probabilities
            rand_val = random.random()
            if rand_val < 0.70:
                attack = 'Normal'
            elif rand_val < 0.78:
                attack = 'DDoS'
            elif rand_val < 0.86:
                attack = 'Port Scan'
            elif rand_val < 0.92:
                attack = 'Brute Force'
            elif rand_val < 0.97:
                attack = 'Botnet Activity'
            else:
                attack = 'Data Exfiltration'
                
            source_ip = f"192.168.1.{random.randint(2, 254)}" if attack == 'Normal' else f"{random.randint(11,200)}.{random.randint(1,254)}.{random.randint(1,254)}.{random.randint(1,254)}"
            dest_ip = f"10.0.0.{random.randint(2, 50)}"
            
            if attack == 'Normal':
                protocol = random.choice(protocols)
                packet_size = random.randint(40, 1500)
                conn_count = random.randint(1, 20)
                service = random.choice(services)
                flag = 'SF'
            elif attack == 'DDoS':
                protocol = 'TCP'
                packet_size = random.randint(40, 100)
                conn_count = random.randint(500, 5000)
                service = 'http'
                flag = 'S0'
            elif attack == 'Port Scan':
                protocol = 'TCP'
                packet_size = 40
                conn_count = random.randint(50, 200)
                service = 'private'
                flag = 'REJ'
            elif attack == 'Brute Force':
                protocol = 'TCP'
                packet_size = random.randint(100, 300)
                conn_count = random.randint(20, 100)
                service = 'ssh'
                flag = 'SF'
            elif attack == 'Data Exfiltration':
                protocol = 'TCP'
                packet_size = random.randint(5000, 15000)
                conn_count = random.randint(1, 5)
                service = 'ftp'
                flag = 'SF'
            else: # Botnet Activity
                protocol = 'UDP'
                packet_size = random.randint(20, 60)
                conn_count = random.randint(100, 300)
                service = 'dns'
                flag = 'SF'
                
            writer.writerow([timestamp, source_ip, dest_ip, protocol, packet_size, conn_count, service, flag, attack])
            
    print(f"Generated {num_records} records to {output_path}")

if __name__ == '__main__':
    generate_kdd_dataset(2000)
