from ultralytics import YOLO

model = YOLO("yolov8n.pt")

def detect_objects(frame):
    results = model(frame, conf=0.5)
    detections = []

    for box in results[0].boxes:
        cls_id = int(box.cls[0])
        label = model.names[cls_id]
        conf = float(box.conf[0])
        detections.append({
            "label": label,
            "confidence": round(conf, 2)
        })

    annotated_frame = results[0].plot()
    return annotated_frame, detections
