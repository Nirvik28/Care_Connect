import React from "react";

function PatientProfile() {
  const patient = {
    name: "John Doe",
    age: 29,
    gender: "Male",
    email: "john.doe@example.com",
    phone: "+1 234 567 890",
  };

  return (
    <div className=" shadow-md rounded-xl p-6 max-w-md mx-auto border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Patient Profile
      </h2>
      <ul className="space-y-2 text-gray-700">
        <li><strong>Name:</strong> {patient.name}</li>
        <li><strong>Age:</strong> {patient.age}</li>
        <li><strong>Gender:</strong> {patient.gender}</li>
        <li><strong>Email:</strong> {patient.email}</li>
        <li><strong>Phone:</strong> {patient.phone}</li>
      </ul>
    </div>
  );
}

export default PatientProfile;

