
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import json, os, threading

app = Flask(__name__)
CORS(app)

DATA_FILE = "events.json"
FRAMES_DIR = "s3/frames"
lock = threading.Lock()


if not os.path.exists(DATA_FILE):
    with open(DATA_FILE, "w") as f:
        json.dump([], f)

@app.route("/upload_event", methods=["POST"])
def upload_event():
    data = request.json

    with lock:
        with open(DATA_FILE, "r") as f:
            try:
                events = json.load(f)
            except:
                events = []

        events.append(data)

        with open(DATA_FILE, "w") as f:
            json.dump(events, f, indent=2)

    return jsonify({"status": "ok"})

@app.route("/events", methods=["GET"])
def get_events():
    with open(DATA_FILE, "r") as f:
        try:
            data = json.load(f)
            if isinstance(data, list):
                return jsonify(data)
            else:
                return jsonify([])
        except:
            return jsonify([])

@app.route("/frames", methods=["GET"])
def list_frames():
    files = sorted(os.listdir(FRAMES_DIR), reverse=True)
    return jsonify(files)

@app.route("/frames/<filename>")
def get_frame(filename):
    return send_from_directory(FRAMES_DIR, filename)

print("EVENT FILE PATH:", os.path.abspath(DATA_FILE))
@app.route("/reset", methods=["POST"])
def reset():
    with lock:
        with open(DATA_FILE, "w") as f:
            json.dump([], f)

        for file in os.listdir(FRAMES_DIR):
            os.remove(os.path.join(FRAMES_DIR, file))

    return jsonify({"status": "reset complete"})


if __name__ == "__main__":
    app.run(debug=True)
