import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (!isAuthenticated) {
      e.preventDefault();
      navigate("/login");
    }
  };

  // Wrap children with onClick or return as-is if not clickable
  return React.cloneElement(children, { onClick: handleClick });
}

export default ProtectedRoute;




