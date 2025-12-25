import EventCard from "./EventCard";

function LiveEvents() {
  return (
    <div className="card">
      <h3>Live Events</h3>
      <div className="grid">
        <EventCard title="Garbage Detection" />
        <EventCard title="Wrong Parking" />
        <EventCard title="Crowd Analytics" />
        <EventCard title="Pothole Detection" />
        <EventCard title="Stray Animal" />
        <EventCard title="Weapon Detection" />
      </div>
    </div>
  );
}

export default LiveEvents;
