import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = ({ email, password }) => {
    console.log("Logging in with:", email, password);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ correct custom hook
export const useAuth = () => useContext(AuthContext);

/* Currently this AuthContext only toggles a boolean isAuthenticated flag (letting any random email/password log in)
 without checking a backend or storing real user data; in a real app it should call the Flask backend,
  validate credentials in MySQL, and store a returned JWT token to truly manage authentication.
*/