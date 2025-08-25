import React, { useState } from "react";
import AppointmentForm from "./AppointmentForm";
import AppointmentList from "./AppointmentList";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const addAppointment = appt => setAppointments(prev => [...prev, appt]);

  return (
    <div className="appointment-wrapper">
      <h1 className="main-title">Appointment Management</h1>
      <div className="appointment-boxes">
        { /*It passes this function to AppointmentForm as a prop named onAddAppointment */ }
        <AppointmentForm onAddAppointment={addAppointment} />
        {/*It passes the current appointment list to AppointmentList as a prop named appointments. */}
        <AppointmentList appointments={appointments} />
      </div>
    </div>
  );
}

export default Appointments;




/*What it means in simple words:
appointments is an array that holds a list of existing appointments.
appt is a new appointment object you want to add.
[...] is the spread operator. It "spreads out" all the existing appointments from the array.
So [...appointments, appt] means:
Take all existing appointments,
And add the new appointment appt at the end of the array,
Creating a new array that contains all of them.
setAppointments(...) is a function that updates the state of the appointments with this new array.
Why use the spread operator here?
In React, you should not directly modify the existing state array (like pushing into it). Instead, you create a new array with the updated data, so React knows to re-render the UI.
This code:
js
setAppointments([...appointments, appt]);
Creates a new array with old appointments + new one and updates the state in an immutable way, triggering React to update the list on the screen.
Analogy:
Imagine you have a list of fruits: ["apple", "banana"]
You want to add "orange".
With spread operator:
js
newList = [...oldList, "orange"]; // ["apple", "banana", "orange"]
You take all old fruits and add "orange" at the end, making a new list*/