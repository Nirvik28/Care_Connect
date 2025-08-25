import React, { useState } from "react";

function Notification() {
  const [notifications] = useState([
    "Your appointment with Dr. Smith is tomorrow at 10 AM.",
    "New health report uploaded to your profile.",
    "Reminder: Take medication at 8 PM."
  ]);

  return (
    // className="bg-white shadow-md rounded-xl p-6 max-w-md mx-auto border border-gray-200"
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Notifications
      </h2>
      {notifications.length === 0 ? (
        <p className="text-gray-500">No new notifications.</p>
      ) : (
        <ul className="space-y-3">
          {notifications.map((note, idx) => (
            <li
              key={idx}
              className="p-3 border rounded-md bg-gray-50 hover:bg-gray-100 transition"
            >
              🔔 {note}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Notification;

