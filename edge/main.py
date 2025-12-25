import cv2, requests, datetime, os
from ultralytics import YOLO

model = YOLO("yolov8n.pt")

cap = cv2.VideoCapture("../videos/sample.mp4")

CLOUD_URL = "http://127.0.0.1:5000/upload_event"
FRAME_SAVE_PATH = "../cloud/s3/frames"

os.makedirs(FRAME_SAVE_PATH, exist_ok=True)

frame_id = 0

while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break

    results = model(frame)
    result = results[0]

    detections = result.summary()

    person_count = sum(1 for d in detections if d["name"] == "person")

    annotated = result.plot()

    if person_count > 0:
        frame_name = f"frame_{frame_id}.jpg"
        frame_path = os.path.join(FRAME_SAVE_PATH, frame_name)
        cv2.imwrite(frame_path, annotated)

        payload = {
            "camera_id": "cam01",
            "event": "person_detected",
            "count": person_count,
            "frame": frame_name,
            "timestamp": datetime.datetime.now().isoformat()
        }

        requests.post(CLOUD_URL, json=payload)
        frame_id += 1

    cv2.imshow("Edge Analytics", annotated)
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()
