import { useEffect, useState } from "react";
import { getFrames } from "../services/api";

function Frames() {
  const [frames, setFrames] = useState([]);
  const [selectedFrame, setSelectedFrame] = useState(null);

  useEffect(() => {
    getFrames().then(setFrames);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Frames Gallery</h2>

      {/* GALLERY GRID */}
      <div className="gallery-grid">
        {frames.map((f) => (
          <img
            key={f}
            src={`http://localhost:5000/frames/${f}`}
            alt=""
            onClick={() => setSelectedFrame(f)}
          />
        ))}
      </div>

      {/* FULL IMAGE MODAL */}
      {selectedFrame && (
        <div
          className="image-modal"
          onClick={() => setSelectedFrame(null)}
        >
          <img
            src={`http://localhost:5000/frames/${selectedFrame}`}
            alt=""
          />
        </div>
      )}
    </div>
  );
}

export default Frames;
