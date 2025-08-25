import React from "react";

function HealthStats() {
  const stats = {
    bloodPressure: "120/80 mmHg",
    heartRate: "72 bpm",
    bloodSugar: "95 mg/dL",
    weight: "70 kg",
  };

  return (
    //className="shadow-md rounded-xl p-6 max-w-md mx-auto border border-gray-200"
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Health Stats
      </h2>
      <ul className="grid grid-cols-2 gap-4 text-gray-700">
        <li className="p-3 border rounded-md bg-gray-50">
          <strong>BP:</strong> {stats.bloodPressure}
        </li>
        <li className="p-3 border rounded-md bg-gray-50">
          <strong>HR:</strong> {stats.heartRate}
        </li>
        <li className="p-3 border rounded-md bg-gray-50">
          <strong>Sugar:</strong> {stats.bloodSugar}
        </li>
        <li className="p-3 border rounded-md bg-gray-50">
          <strong>Weight:</strong> {stats.weight}
        </li>
      </ul>
    </div>
  );
}

export default HealthStats;
