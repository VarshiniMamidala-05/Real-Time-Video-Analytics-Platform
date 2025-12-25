import { useEffect, useState, useRef } from "react";
import { getEvents } from "../services/api";
import AlertBox from "../components/AlertBox";
import AlertList from "../components/AlertList";
import LiveChart from "../components/LiveChart";

function Dashboard() {
  /* ================= STATE ================= */

  const [events, setEvents] = useState([]);
  const [analysisData, setAnalysisData] = useState([]);

  const [activeAlert, setActiveAlert] = useState(null);
  const [alertList, setAlertList] = useState([]);
  const [ackFrames, setAckFrames] = useState([]);

  const [activeCamera, setActiveCamera] = useState("ALL");

  // 🔒 Track last processed frame (CRITICAL FIX)
  const lastTimestampRef = useRef(null);

  /* ================= DATA FETCH ================= */

  useEffect(() => {
    const fetchData = async () => {
      const data = await getEvents();
      if (!Array.isArray(data)) return;

      setEvents(data);

      /* ---------- CAMERA FILTER ---------- */
      const filtered =
        activeCamera === "ALL"
          ? data
          : data.filter(e => e.camera_id === activeCamera);

      /* ---------- LIVE GRAPH (FRAME-WISE) ---------- */
      const personFrames = filtered.filter(
        e =>
          e.event === "person_detected" &&
          typeof e.count === "number" &&
          e.timestamp
      );

      if (personFrames.length > 0) {
        const latest = personFrames[personFrames.length - 1];

        // ✅ ADD POINT ONLY IF NEW FRAME
        if (latest.timestamp !== lastTimestampRef.current) {
          lastTimestampRef.current = latest.timestamp;

          setAnalysisData(prev => {
            const updated = [
              ...prev,
              {
                time: new Date(latest.timestamp).toLocaleTimeString(),
                count: latest.count,
                camera: latest.camera_id
              }
            ];
            return updated.slice(-100); // keep last 100 frames
          });
        }
      }

      /* ---------- ALERT LOGIC ---------- */
      if (activeAlert) return;

      for (let e of filtered) {
        if (ackFrames.includes(e.frame)) continue;

        if (e.event === "person_detected" && e.count >= 4) {
          let severity = "low";
          if (e.count >= 8) severity = "high";
          else if (e.count >= 4) severity = "medium";

          const alert = {
            message: `CROWD ALERT (${e.count} persons)`,
            camera: e.camera_id,
            frame: e.frame,
            time: e.timestamp,
            severity
          };

          setActiveAlert(alert);
          setAlertList(prev => [alert, ...prev]);
          break;
        }
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, [activeAlert, ackFrames, activeCamera]);

  /* ================= ACTIONS ================= */

  const clearCurrentAlert = () => {
    if (!activeAlert) return;

    setAckFrames(prev => [...prev, activeAlert.frame]);
    setActiveAlert(null);
  };

  const clearAlertHistory = () => {
    setAlertList([]);
    setAckFrames([]);
  };

  /* ================= UI ================= */

  return (
    <div className="dashboard-container">

      {/* ===== LEFT PANEL ===== */}
      <div className="left-panel">
        <div className="stat-card">
          <h4>Total Events</h4>
          <p>{events.length}</p>
        </div>

        <div className="stat-card">
          <h4>Frames Analyzed</h4>
          <p>{analysisData.length}</p>
        </div>

        <div className="stat-card">
          <h4>Status</h4>
          <p>{events.length ? "Live" : "Offline"}</p>
        </div>
      </div>

      {/* ===== CENTER PANEL ===== */}
      <div className="center-panel">

        {/* CAMERA TABS */}
        <div className="camera-tabs">
          {["ALL", "cam01", "cam02"].map(cam => (
            <button
              key={cam}
              className={activeCamera === cam ? "tab active" : "tab"}
              onClick={() => setActiveCamera(cam)}
            >
              {cam}
            </button>
          ))}
        </div>

        {/* ACTIVE ALERT */}
        {activeAlert && (
          <AlertBox alert={activeAlert} onClear={clearCurrentAlert} />
        )}

        {/* LIVE GRAPH */}
        <LiveChart analysisData={analysisData} />

      </div>

      {/* ===== RIGHT PANEL ===== */}
      <div className="right-panel">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>Alert History</h3>
          <button className="action-btn" onClick={clearAlertHistory}>
            Clear
          </button>
        </div>

        <AlertList alerts={alertList} />
      </div>

    </div>
  );
}

export default Dashboard;
