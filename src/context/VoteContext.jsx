import React, { createContext, useContext, useState } from "react";

const VoteContext = createContext();

export function VoteProvider({ children }) {
  const [votes, setVotes] = useState({ A: 0, B: 0, C: 0 });

  const vote = (candidate) => {
    setVotes((prev) => ({ ...prev, [candidate]: prev[candidate] + 1 }));
  };

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  const leadingCandidate =
    totalVotes === 0
      ? "No votes yet"
      : Object.entries(votes).reduce((a, b) => (b[1] > a[1] ? b : a))[0];

  return (
    <VoteContext.Provider value={{ votes, vote, totalVotes, leadingCandidate }}>
      {children}
    </VoteContext.Provider>
  );
}

export const useVote = () => useContext(VoteContext);
