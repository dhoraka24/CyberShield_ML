import pandas as pd

def verify_dataset():
    file_path = "defense_network_dataset.csv"
    
    try:
        print(f"Loading dataset from: {file_path}...\n")
        df = pd.read_csv(file_path)
        
        print("-" * 50)
        print("1. Dataset Shape (Rows, Columns):")
        print(df.shape)
        print(f"\nTotal Records: {df.shape[0]}")
        if df.shape[0] > 1000:
            print("[SUCCESS] Dataset contains more than 1000 records.")
        else:
            print("[WARNING] Dataset contains 1000 or fewer records.")
        
        print("\n" + "-" * 50)
        print("2. First 10 Rows:")
        print(df.head(10))
        
        print("\n" + "-" * 50)
        print("3. Value Counts for 'attack_type':")
        if 'attack_type' in df.columns:
            print(df['attack_type'].value_counts())
        else:
            print("Column 'attack_type' not found in the dataset.")
            
        print("\n" + "-" * 50)
        print("4. Dataset Statistics Summary:")
        print(df.describe())
        print("-" * 50)
        
    except FileNotFoundError:
        print(f"Error: Could not find the file '{file_path}'. Please ensure it exists in the current directory.")
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    verify_dataset()
