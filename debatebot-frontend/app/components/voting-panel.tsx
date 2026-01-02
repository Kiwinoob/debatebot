"use client";

import { useState, useEffect } from "react";
import { debateApi } from "@/app/lib/api";
import { VoteCount } from "@/app/lib/types";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

interface VotingPanelProps {
  debateId: string;
  persona1: string;
  persona2: string;
}

export default function VotingPanel({
  debateId,
  persona1,
  persona2,
}: VotingPanelProps) {
  const [votes, setVotes] = useState<VoteCount | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchVotes = async () => {
    try {
      const data = await debateApi.getVotes(debateId);
      setVotes(data);
    } catch (error) {
      console.error("Failed to fetch votes:", error);
    }
  };

  useEffect(() => {
    fetchVotes();
    const interval = setInterval(fetchVotes, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, [debateId]);

  const handleVote = async (persona: string) => {
    setLoading(true);
    try {
      await debateApi.castVote(debateId, persona);
      setHasVoted(true);
      toast.success("Vote recorded!");
      await fetchVotes();
    } catch (error: any) {
      if (error.response?.status === 400) {
        toast.error("You have already voted on this debate");
        setHasVoted(true);
      } else {
        toast.error("Failed to cast vote");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!votes) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h3 className="text-2xl font-bold text-center mb-6">Cast Your Vote</h3>

      {hasVoted ? (
        <p className="text-center text-green-600 font-semibold mb-6">
          ✓ Thank you for voting!
        </p>
      ) : (
        <p className="text-center text-gray-600 mb-6">
          Which AI made the stronger argument?
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <button
          onClick={() => handleVote(persona1)}
          disabled={hasVoted || loading}
          className="p-6 border-2 border-blue-300 rounded-xl hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <div className="text-2xl font-bold text-blue-900 mb-2">
            {persona1}
          </div>
          <div className="text-3xl font-bold text-blue-600">
            {votes.persona_1_percentage.toFixed(1)}%
          </div>
          <div className="text-sm text-gray-600 mt-2">
            {votes.persona_1_votes} votes
          </div>
        </button>

        <button
          onClick={() => handleVote(persona2)}
          disabled={hasVoted || loading}
          className="p-6 border-2 border-purple-300 rounded-xl hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <div className="text-2xl font-bold text-purple-900 mb-2">
            {persona2}
          </div>
          <div className="text-3xl font-bold text-purple-600">
            {votes.persona_2_percentage.toFixed(1)}%
          </div>
          <div className="text-sm text-gray-600 mt-2">
            {votes.persona_2_votes} votes
          </div>
        </button>
      </div>

      <div className="bg-gray-100 rounded-xl p-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>{persona1}</span>
          <span>{persona2}</span>
        </div>
        <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${votes.persona_1_percentage}%` }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-full"
          />
        </div>
        <div className="text-center text-sm text-gray-600 mt-2">
          Total votes: {votes.total_votes}
        </div>
      </div>
    </div>
  );
}
