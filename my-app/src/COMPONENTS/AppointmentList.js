import React from "react";

function AppointmentList({ appointments }) {
  return (
    <div className="list-container">
      <h2 className="list-title">Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        <ul>
          {appointments.map(appt => (
            <li key={appt.id} className="appt-item">
              <strong>Date:</strong> {appt.date} &nbsp; 
              <strong>Time:</strong> {appt.time} &nbsp; 
              <strong>Doctor:</strong> Dr. {appt.doctor}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AppointmentList;






