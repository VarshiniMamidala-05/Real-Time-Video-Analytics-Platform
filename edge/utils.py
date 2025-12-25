import requests
import json

def send_event_to_cloud(event_data):
    try:
        response = requests.post(
            "http://127.0.0.1:5000/upload_event",
            json=event_data,
            timeout=2
        )
        print("Sent to cloud:", response.status_code)
    except Exception as e:
        print("Cloud not reachable:", e)
