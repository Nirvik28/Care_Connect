import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./COMPONENTS/Header";
import Footer from "./COMPONENTS/Footer";
import Appointments from "./COMPONENTS/Appointments";
import AppointmentButton from "./COMPONENTS/AppointmentButton";
import EmergencyButton from "./COMPONENTS/EmergencyButton";
import HealthStats from "./COMPONENTS/HealthStats";
import EmergencyPage from "./COMPONENTS/EmergencyPage";
import Notification from "./COMPONENTS/Notification";
import "./App.css";

function Dashboard() {
  // Cards without ProtectedRoute wrapper
  const cards = [
    {
      title: "Emergency",
      content: <EmergencyButton />,
      gradient: "gradient-red",
    },
    {
      title: "Appointment",
      content: <AppointmentButton />,
      gradient: "gradient-purple",
    },
    {
      title: "Health Stats",
      content: <HealthStats />,
      gradient: "gradient-green",
    },
    {
      title: "Notifications",
      content: <Notification />,
      gradient: "gradient-teal",
    },
  ];

  return (
    <div className="content-container">
      <h1 className="app-title fade-in">WELCOME TO CARE-CONNECT</h1>
      {cards.map((card, index) => (
        <div key={index} className={`card ${card.gradient} fade-in`}>
          <h2 className="card-title">{card.title}</h2>
          <div className="card-body">{card.content}</div>
        </div>
      ))}
    </div>
  );
}

function App() {
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <Header links={navLinks} />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/emergency" element={<EmergencyPage />} />
        <Route path="/appointments" element={<Appointments />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
