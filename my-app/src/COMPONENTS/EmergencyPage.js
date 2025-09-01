import React, { useState, useEffect } from "react";
import Map from "./Map";
import './EmergencyPage.css'; 

function EmergencyPage() {
  const [contacts, setContacts] = useState([]);
  const [permissionDenied, setPermissionDenied] = useState(false);

  // Simulated API data for ambulance bookings (replace with actual backend call)
  const ambulanceOptions = [
    { id: 1, name: "Ambulance A", contact: "123-456-7890" },
    { id: 2, name: "Ambulance B", contact: "987-654-3210" },
  ];

  // Function to request contacts permission (for supported browsers, demo only)
  const getContacts = async () => {
    if ("contacts" in navigator && "ContactsManager" in window) {
      try {
        const props = ["name", "tel"];
        const opts = { multiple: true };
        const contacts = await navigator.contacts.select(props, opts);
        setContacts(contacts);
      } catch (err) {
        setPermissionDenied(true);
        console.error("Permission denied or error fetching contacts", err);
      }
    } else {
      setPermissionDenied(true);
      console.warn("Contacts API not supported in this browser.");
    }
  };

  useEffect(() => {
    getContacts();
  }, []);

  const bookAmbulance = (ambulance) => {
    alert(`Ambulance '${ambulance.name}' booked! Contact: ${ambulance.contact}`);
    // Here you would call your backend API later
  };

  return (
    <div className="emergency-page p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl mb-6 font-bold text-red-700">Emergency Page</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Speed Dial Contacts</h2>
        {permissionDenied ? (
          <p className="text-red-600">Permission denied or Contacts API not supported</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {contacts.length === 0 ? (
              <p>Loading contacts or no contacts available...</p>
            ) : (
              contacts.map((contact, idx) => (
                <button
                  key={idx}
                  onClick={() => alert(`Dialing ${contact.name} - ${contact.tel}`)}
                  className="bg-blue-100 text-blue-800 px-4 py-2 rounded-md shadow"
                >
                  {contact.name} - {contact.tel}
                </button>
              ))
            )}
          </div>
        )}
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Ambulance Booking</h2>
        <div className="flex flex-col gap-3">
          {ambulanceOptions.map((amb) => (
            <button
              key={amb.id}
              onClick={() => bookAmbulance(amb)}
              className="bg-red-300 hover:bg-red-500 text-white font-semibold rounded py-2"
            >
              Book {amb.name} ({amb.contact})
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Map and Route Tracker</h2>
        <Map />
      </section>
    </div>
  );
}

export default EmergencyPage;
