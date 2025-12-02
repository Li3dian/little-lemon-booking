import React, { useReducer } from "react";
import BookingForm from "./components/BookingForm";


// 1️⃣ Initializer function
function initializeTimes() {
  // Hier kunnen later API-calls komen
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
}

// 2️⃣ Reducer function
function updateTimes(state, action) {
  // Voor nu blijft het altijd dezelfde lijst,
  // maar je kunt dit later dynamisch maken op basis van de datum.
  if (action.type === "UPDATE_TIMES") {
    console.log("Selected date:", action.payload);
    return initializeTimes(); // placeholder, kan afhankelijk worden van date
  }
  return state;
}

export default function Main() {
  // 3️⃣ Gebruik useReducer
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

  return (
    <main>
      <h1>Reserve your table</h1>
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} />
    </main>
  );
}