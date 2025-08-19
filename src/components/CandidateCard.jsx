import React from "react";

export default function CandidateCard({ name, votes, onVote }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{name}</h3>
      <p>Votes: {votes}</p>
      <button onClick={onVote}>Vote</button>
    </div>
  );
}
