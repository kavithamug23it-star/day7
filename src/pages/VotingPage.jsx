import React from "react";
import { useVote } from "../context/VoteContext";
import CandidateCard from "../components/CandidateCard";

export default function VotingPage() {
  const { votes, vote, leadingCandidate } = useVote();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Voting Page</h1>

      <div className="space-y-4">
        <CandidateCard
          name="Candidate A"
          votes={votes.A}
          onVote={() => vote("A")}
        />
        <CandidateCard
          name="Candidate B"
          votes={votes.B}
          onVote={() => vote("B")}
        />
        <CandidateCard
          name="Candidate C"
          votes={votes.C}
          onVote={() => vote("C")}
        />
      </div>

      <h2 className="mt-6 text-xl font-semibold">
        Leading Candidate: {leadingCandidate}
      </h2>
    </div>
  );
}
