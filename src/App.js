import { useState } from "react";
import TextField from "./TextField";
import EventChart from "./EventChart";

function App() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  function handleNameChange(e) {
    const cleaned = e.target.value.replace(/[<>]/g, "");
    setName(cleaned);
    setError("");
  }

  function addEvent() {
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter an event name.");
      return;
    }
    if (!date) {
      setError("Please pick a date.");
      return;
    }
    setEvents([...events, { id: Date.now(), name: trimmed, date }]);
    setName("");
    setDate("");
  }

  function removeEvent() {
    setEvents(events.slice(0, -1));
  }

  function sortEvents() {
    setEvents([...events].sort((a, b) => a.date.localeCompare(b.date)));
  }

  return (
    <div className="app">
      <h1>AlmostThere…</h1>

      <TextField value={name} onChange={handleNameChange} error={error} />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={addEvent}>Add Event</button>
      <button onClick={removeEvent}>Remove Event</button>
      <button onClick={sortEvents}>Sort by Date</button>

      <h2>Upcoming Events</h2>
      <ul>
        {events.map((event) => (
          <li key={event.id}>
            {event.name} – {event.date}
          </li>
        ))}
      </ul>

      <h2>Days Until Each Event</h2>
      <EventChart events={events} />
    </div>
  );
}

export default App;
