"use client";

import { useState } from "react";

export default function DashboardPage() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budgetType, setBudgetType] = useState("Medium");
  const [interests, setInterests] = useState("");
  const [trip, setTrip] = useState<any>(null);

  const generateTrip = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://127.0.0.1:5000/api/trips/ai-generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          destination,
          days: Number(days),
          budgetType,
          interests: interests.split(","),
        }),
      }
    );

    const data = await response.json();
    setTrip(data.trip);
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-6">
        AI Travel Planner
      </h1>
      <p className="text-gray-400 mb-6">
AI Powered Travel Itinerary Generator
</p>

      <div className="max-w-xl space-y-4">
        <input
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full p-3 rounded bg-slate-800"
        />

        <input
          placeholder="Days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="w-full p-3 rounded bg-slate-800"
        />

        <select
          value={budgetType}
          onChange={(e) => setBudgetType(e.target.value)}
          className="w-full p-3 rounded bg-slate-800"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          placeholder="Food,Culture,Shopping"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
          className="w-full p-3 rounded bg-slate-800"
        />

        <button
          onClick={generateTrip}
          className="bg-blue-600 px-6 py-3 rounded"
        >
          Generate Trip
        </button>
      </div>

      {trip && (
        <pre className="mt-8 bg-slate-800 p-4 rounded overflow-auto">
          {JSON.stringify(trip, null, 2)}
        </pre>
      )}
    </main>
  );
}