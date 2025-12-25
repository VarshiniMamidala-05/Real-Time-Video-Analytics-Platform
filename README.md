# Real-Time Video Analytics

## Overview
Real-Time Video Analytics is a project designed to analyze video streams in real-time using advanced machine learning techniques. The project includes various components for video processing, data visualization, and user interaction.

## Project Structure
```
d:\RealTimeVideoAnaltics
├── README.md
├── cloud/
│   ├── app.py
│   └── requirements.txt
│   └── s3/
│       ├── metadata.json
│       └── frames/
├── dashboard/
│   ├── package.json
│   └── public/
│       ├── index.html
│       ├── manifest.json
│       └── robots.txt
│   └── src/
│       ├── App.css
│       ├── App.js
│       ├── App.test.js
│       ├── index.css
│       ├── index.js
│       ├── reportWebVitals.js
│       ├── setupTests.js
│       └── components/
│           ├── AlertBox.js
│           ├── AlertList.js
│           ├── FramesGallery.js
│           ├── LiveChart.js
│           ├── MetadataTable.js
│           └── Navbar.js
│       └── pages/
│           ├── Dashboard.js
│           ├── Frames.js
│           └── Metadata.js
│       └── services/
│           └── api.js
│       └── styles/
│           └── Dashboard.css
├── edge/
│   ├── detector.py
│   ├── main.py
│   ├── requirements.txt
│   ├── utils.py
│   └── yolov8n.pt
└── videos/
```

## Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd RealTimeVideoAnaltics
   ```
3. Create a virtual environment:
   ```bash
   python -m venv venv
   ```
4. Activate the virtual environment:
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```
5. Install the required packages:
   - For the cloud component:
     ```bash
     pip install -r cloud/requirements.txt
     ```
   - For the edge component:
     ```bash
     pip install -r edge/requirements.txt
     ```
   - For the dashboard:
     ```bash
     cd dashboard
     npm install
     ```

## Usage
- To run the cloud application:
  ```bash
  python cloud/app.py
  ```
- To start the dashboard:
  ```bash
  npm start
  ```
- To run the edge detection:
  ```bash
  python edge/main.py
  ```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments
- [YOLOv8](https://github.com/ultralytics/yolov5) for object detection.
- [React](https://reactjs.org/) for building the user interface.