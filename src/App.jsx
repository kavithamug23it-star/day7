import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import VotingPage from "./pages/VotingPage";
import ResultsPage from "./pages/ResultsPage";

export default function App() {
  return (
    <div className="p-6 font-sans">
      <nav className="mb-6 space-x-4">
        <Link to="/" className="text-blue-600 font-semibold">Voting</Link>
        <Link to="/results" className="text-blue-600 font-semibold">Results</Link>
      </nav>

      <Routes>
        <Route path="/" element={<VotingPage />} />
        <Route path="/results" element={<ResultsPage />} />
      </Routes>
    </div>
  );
}
