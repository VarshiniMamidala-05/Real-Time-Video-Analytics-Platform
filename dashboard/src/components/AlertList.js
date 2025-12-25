function AlertList({ alerts }) {
  return (
    <div className="alert-history">
      

      {alerts.map((a, i) => (
        <div key={i} className="history-item">
          <p>{a.message}</p>
          <small>{a.time}</small>
        </div>
      ))}
    </div>
  );
}

export default AlertList;
