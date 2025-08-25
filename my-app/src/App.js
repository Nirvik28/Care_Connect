import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./COMPONENTS/Header";
import Footer from "./COMPONENTS/Footer";
import Appointments from "./COMPONENTS/Appointments";
import AppointmentButton from "./COMPONENTS/AppointmentButton";
import ChatBox from "./COMPONENTS/ChatBox";
import EmergencyButton from "./COMPONENTS/EmergencyButton";
import HealthStats from "./COMPONENTS/HealthStats";
import EmergencyPage from "./COMPONENTS/EmergencyPage";
import Notification from "./COMPONENTS/Notification";
import { AuthProvider } from "./COMPONENTS/AuthContext";
import ProtectedRoute from "./COMPONENTS/ProtectedRoute";
import "./App.css";

function Dashboard() {
  // Move your cards logic into the dashboard/home
  const cards = [
    {
      title: "Emergency",
      content: (
        <ProtectedRoute>
          <EmergencyButton />
        </ProtectedRoute>
      ),
      gradient: "gradient-red",
    },
    {
      title: "Appointment",
      content: (
        <ProtectedRoute>
          <AppointmentButton />
        </ProtectedRoute>
      ),
      gradient: "gradient-purple",
    },
    {
      title: "Health Stats",
      content: (
        <ProtectedRoute>
          <HealthStats />
        </ProtectedRoute>
      ),
      gradient: "gradient-green",
    },
    {
      title: "Notifications",
      content: (
        <ProtectedRoute>
          <Notification />
        </ProtectedRoute>
      ),
      gradient: "gradient-teal",
    },
    {
      title: "Chat",
      content: (
        <ProtectedRoute>
          <ChatBox />
        </ProtectedRoute>
      ),
      gradient: "gradient-teal",
    },
  ];

  return (
    <div className="content-container">
      <h1 className="app-title fade-in">Welcome to CareConnect 🚑</h1>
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
    <AuthProvider>
      <Header links={navLinks} />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/emergency"
          element={
            <ProtectedRoute>
              <EmergencyPage />
            </ProtectedRoute>
          }
        />
        {/* Added Appointments Route */}
        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </AuthProvider>
  );
}

export default App;










/*can u epxlon the overall thing in an analogy

Absolutely! Here’s the *analogy for your React authentication setup with routes and context*, inspired by an apartment building:

***

## 🏢 Your App = An Apartment Building

### 1. *AuthProvider = The Main Security Desk (Reception)*
- The security desk (AuthProvider) keeps the master list of who is a resident (logged in), and who is just a visitor (not logged in).
- Every apartment and service inside the building can call the desk to check if someone should have access.

***

### 2. *AuthContext = The Security Database*
- This is the up-to-date record at the security desk.
- It stores:
  - Who’s currently inside (isAuthenticated)
  - How to buzz someone in (login)
  - How to sign someone out (logout)

***

### 3. *useAuth = The Intercom Phone*
- Any apartment or room can pick up the phone (the useAuth() hook) and call the front desk to ask:
  - "Am I a verified resident?"
  - "Log me in!"
  - "Log me out!"

***

### 4. *Routes = The Hallways and Apartment Doors*
- The hallways (<Routes>) let people walk to different apartments (paths like /, /profile, /appointments).
- Each <Route> is a door to a specific apartment or area.

***

### 5. *ProtectedRoute = The Door Lock with Security Check*
- Some doors (routes) have special locks (ProtectedRoute).
- If a resident (authenticated user) comes to the door and asks to go in, the security desk (AuthProvider) checks the list. If they’re registered, the door opens; if not, security sends them to the front desk (usually /login).

***

### 6. *Inside the Apartments (element)*
- Once a person (user) is inside an apartment (route), they see the furniture and features intended for that room (components like Map, Loader, Profile).

***

## *Summary Walk-Through*
- When you walk into the building, the security desk (AuthProvider) knows if you belong.
- If you try to enter a locked apartment, the lock (ProtectedRoute) asks the security desk if you’re a resident.
  - If YES, you get inside and see what’s there.
  - If NO, you are sent to register at the front desk (login).
- Every time you move in the building (change route), this check happens instantly—but politely and invisibly!

*** */

