"use client";

import { useState } from "react";

export default function DashboardPage() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budgetType, setBudgetType] = useState("Medium");
  const [interests, setInterests] = useState("");
  const [trip, setTrip] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generateTrip = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "https://ai-travel-planner-pjfe.onrender.com/api/trips/ai-generate",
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
            interests: interests
              .split(",")
              .map((item) => item.trim()),
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      if (data.trip) {
        setTrip(data.trip);
      } else {
        alert(data.message || "Failed to generate trip");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-2">
        AI Travel Planner
      </h1>

      <p className="text-gray-400 mb-8">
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
          type="number"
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
          disabled={loading}
          className="bg-blue-600 px-6 py-3 rounded hover:bg-blue-700"
        >
          {loading ? "Generating..." : "Generate Trip"}
        </button>
      </div>

      {trip && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">
            Generated Trip
          </h2>

          <pre className="bg-slate-800 p-4 rounded overflow-auto text-sm">
            {JSON.stringify(trip, null, 2)}
          </pre>
        </div>
      )}
    </main>
  );
}