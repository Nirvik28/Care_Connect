import React, { useState } from "react";
//This tells the parent, “Hey, add this new appointment!”
function AppointmentForm({ onAddAppointment }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [doctor, setDoctor] = useState("");

  // Simulated AI voice booking (replace with real AI later)
  const handleVoiceBooking = () => {
    // Pretend AI found Dr. Smith at 10am tomorrow
    const aiAppointment = {
      id: Date.now(),
      date: new Date(Date.now() + 86400000).toISOString().slice(0,10), // tomorrow
      time: "10:00",
      doctor: "Smith (AI Selected)"
    };
    onAddAppointment(aiAppointment);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time || !doctor) return;
    onAddAppointment({ id: Date.now(), date, time, doctor });
    setDate(""); setTime(""); setDoctor("");
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Book Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
        <input type="time" value={time} onChange={e => setTime(e.target.value)} required />
        <input type="text" placeholder="Doctor's Name" value={doctor} onChange={e => setDoctor(e.target.value)} required />
        <button type="submit" className="form-btn">Add Appointment</button>
      </form>
      <button type="button" className="voice-btn" onClick={handleVoiceBooking}>
        <span role="img" aria-label="microphone">🎤</span> Book by Voice (AI)
      </button>
    </div>
  );
}

export default AppointmentForm;




