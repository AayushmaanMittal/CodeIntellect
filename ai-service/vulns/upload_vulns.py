
import pandas as pd
import requests
import time

API_URL = "http://localhost:8000/embed/save"
CSV_FILE = r'C:\Users\aayue\OneDrive\Desktop\Major Project\ai-service\vulns\vulns_filtered1.csv' 


def upload_from_csv():
    df = pd.read_csv(CSV_FILE)
    START_FROM = 3894
    df = df.iloc[START_FROM:]
    total = len(df)
    print(f"Uploading {total} samples from {CSV_FILE}")

    for i, row in df.iterrows():
        data = {
            "code": row["code"],
            "language": row["language"],
            "safety": row["safety"]
        }

        try:
            response = requests.post(API_URL, json=data)
            print(f"[{i+1}] {response.status_code} - {response.json()}")
            time.sleep(0.25)
        except Exception as e:
            print(f"[{i+1}] Error: {e}")

if __name__ == "__main__":
    upload_from_csv()
