import React from "react";
import { useVote } from "../context/VoteContext";

export default function ResultsPage() {
  const { votes, totalVotes, leadingCandidate } = useVote();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Results Page</h1>

      <ul className="space-y-2">
        <li>Candidate A: {votes.A} votes</li>
        <li>Candidate B: {votes.B} votes</li>
        <li>Candidate C: {votes.C} votes</li>
      </ul>

      <h2 className="mt-6 text-xl">Total Votes: {totalVotes}</h2>
      <h2 className="mt-2 text-xl font-semibold">
        Leading Candidate: {leadingCandidate}
      </h2>
    </div>
  );
}
