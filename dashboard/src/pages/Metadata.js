import { useEffect, useState } from "react";
import { getEvents } from "../services/api";

function Metadata() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents().then(data => {
      setEvents(Array.isArray(data) ? data : []);
    });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Event Metadata</h2>

      <div className="table-container">
        <table className="meta-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Camera</th>
              <th>Event</th>
              <th>Persons</th>
              <th>Timestamp</th>
              <th>Frame</th>
            </tr>
          </thead>

          <tbody>
            {events.map((e, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{e.camera_id}</td>
                <td>{e.event}</td>
                <td>{e.count ?? "-"}</td>
                <td>{new Date(e.timestamp).toLocaleString()}</td>
                <td>{e.frame}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Metadata;
