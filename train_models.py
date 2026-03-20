import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.ensemble import IsolationForest
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import warnings
import pickle
warnings.filterwarnings('ignore')

def main():
    print("1. Loading dataset...")
    df = pd.read_csv('defense_network_dataset.csv')
    
    print("2. Separating features and labels...")
    X = df.drop(columns=['attack_type'])
    y = df['attack_type']
    
    print("3. Encoding categorical labels...")
    le = LabelEncoder()
    y_encoded = le.fit_transform(y)
    
    print("4. Splitting dataset (80/20)...")
    X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)
    
    # Standardizing the features for SVM and other models
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    print("\n========= Training Models =========")
    
    # ---------------------------------------------------------
    # 1. Random Forest Classifier
    # ---------------------------------------------------------
    print("\n[1] Training Random Forest Classifier...")
    rf_model = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=10)
    rf_model.fit(X_train_scaled, y_train)
    rf_pred = rf_model.predict(X_test_scaled)
    rf_acc = accuracy_score(y_test, rf_pred)
    
    print("\n=== Random Forest Results ===")
    print(f"Accuracy Score: {rf_acc * 100:.2f}%")
    print("\nClassification Report:")
    print(classification_report(y_test, rf_pred, target_names=le.classes_))
    print("Confusion Matrix:")
    print(confusion_matrix(y_test, rf_pred))
    
    # ---------------------------------------------------------
    # 2. Support Vector Machine (SVM)
    # ---------------------------------------------------------
    print("\n" + "="*50)
    print("\n[2] Training Support Vector Machine (SVM)...")
    svm_model = SVC(kernel='rbf', C=1.0, random_state=42)
    svm_model.fit(X_train_scaled, y_train)
    svm_pred = svm_model.predict(X_test_scaled)
    svm_acc = accuracy_score(y_test, svm_pred)
    
    print("\n=== SVM Results ===")
    print(f"Accuracy Score: {svm_acc * 100:.2f}%")
    print("\nClassification Report:")
    print(classification_report(y_test, svm_pred, target_names=le.classes_))
    print("Confusion Matrix:")
    print(confusion_matrix(y_test, svm_pred))
    
    # ---------------------------------------------------------
    # 3. Isolation Forest
    # ---------------------------------------------------------
    print("\n" + "="*50)
    print("\n[3] Training Isolation Forest...")
    # Isolation Forest is for anomaly detection (Unsupervised)
    # It outputs 1 for inliers (normal) and -1 for outliers (anomalies).
    # We must map our test set labels to match this for evaluation.
    normal_idx = le.transform(['normal'])[0]
    y_test_binary = np.where(y_test == normal_idx, 1, -1)
    
    # The dataset has 1400 normal and 600 attacks (30% anomalies)
    iso_model = IsolationForest(contamination=0.3, random_state=42)
    iso_model.fit(X_train_scaled)
    iso_pred = iso_model.predict(X_test_scaled)
    iso_acc = accuracy_score(y_test_binary, iso_pred)
    
    print("\n=== Isolation Forest Results ===")
    print(f"Accuracy Score: {iso_acc * 100:.2f}%")
    print("\nClassification Report:")
    # -1: Anomaly, 1: Normal
    print(classification_report(y_test_binary, iso_pred, target_names=['Anomaly (-1)', 'Normal (1)']))
    print("Confusion Matrix:")
    print(confusion_matrix(y_test_binary, iso_pred))
    
    print("\n" + "="*50)
    print("\n[4] Saving Models and Preprocessors...")
    
    # Save Preprocessors
    with open('scaler.pkl', 'wb') as f:
        pickle.dump(scaler, f)
    with open('label_encoder.pkl', 'wb') as f:
        pickle.dump(le, f)
        
    # Save Models
    with open('rf_model.pkl', 'wb') as f:
        pickle.dump(rf_model, f)
    with open('svm_model.pkl', 'wb') as f:
        pickle.dump(svm_model, f)
    with open('iso_model.pkl', 'wb') as f:
        pickle.dump(iso_model, f)
        
    print("[SUCCESS] Successfully saved trained models (rf_model.pkl, svm_model.pkl, iso_model.pkl) and preprocessors!")

if __name__ == "__main__":
    main()
