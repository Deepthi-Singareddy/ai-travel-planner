export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white">
      <h1 className="text-5xl font-bold mb-4">
        AI Travel Planner
      </h1>

      <p className="text-lg text-slate-300 mb-8">
        Plan smarter trips with AI-generated itineraries
      </p>

      <div className="flex gap-4">
        <button className="bg-blue-600 px-6 py-3 rounded-lg">
          Login
        </button>

        <button className="bg-green-600 px-6 py-3 rounded-lg">
          Register
        </button>
      </div>
    </main>
  );
}