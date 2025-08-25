import React from "react";
import { useNavigate } from "react-router-dom";

function EmergencyButton() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center mt-10">
      <button
        onClick={() => navigate("/emergency")}
        className="emergency-btn"
      >
        🚨 Emergency
      </button>
    </div>
  );
}

export default EmergencyButton;



