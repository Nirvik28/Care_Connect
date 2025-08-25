import { useNavigate } from "react-router-dom";

function AppointmentButton() {
  const navigate = useNavigate();

  return (
    <button 
      className="appointment-btn" 
      onClick={() => navigate("/appointments")}
    >
      Go to Appointment Management
    </button>
  );
}

export default AppointmentButton;