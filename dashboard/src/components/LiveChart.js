
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale
);

function LiveChart({ analysisData }) {

  // ✅ HARD GUARD
  if (!Array.isArray(analysisData) || analysisData.length === 0) {
    return (
      <div className="graph-wrapper">
        <p>Waiting for live video data…</p>
      </div>
    );
  }

  const data = {
    labels: analysisData.map(d => d.time),
    datasets: [
      {
        label: "Persons per Frame",
        data: analysisData.map(d => d.count),
        borderColor: "#facc15",
        backgroundColor: "rgba(250,204,21,0.2)",
        tension: 0.4,
        pointRadius: 2
      }
    ]
  };

  const options = {
    responsive: true,
    animation: false, // 🔥 IMPORTANT FOR LIVE DATA
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return (
    <div className="graph-wrapper" style={{ height: "320px" }}>
      <Line data={data} options={options} />
    </div>
  );
}

export default LiveChart;
