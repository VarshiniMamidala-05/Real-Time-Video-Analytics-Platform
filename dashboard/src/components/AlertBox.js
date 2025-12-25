import { useState } from "react";

function AlertBox({ alert, onClear }) {
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <>
      <div className="alert-ui">
        <div className="alert-header">🚨 {alert.message}</div>

        <img
          src={`http://localhost:5000/frames/${alert.frame}`}
          alt=""
          onClick={() => setFullscreen(true)}
        />

        <button onClick={onClear}>Acknowledge</button>
      </div>

      {fullscreen && (
        <div className="fullscreen-overlay" onClick={() => setFullscreen(false)}>
          <img
            src={`http://localhost:5000/frames/${alert.frame}`}
            alt=""
          />
        </div>
      )}
    </>
  );
}

export default AlertBox;
