"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { debateApi } from "@/app/lib/api";
import { Debate } from "@/app/lib/types";
import { useDebateStore } from "@/app/lib/store";
import DebateView from "@/app/components/debate-view";
import VotingPanel from "@/app/components/voting-panel";

export default function DebatePage() {
  const params = useParams();
  const router = useRouter();
  const debateId = params.id as string;
  const [debate, setDebate] = useState<Debate | null>(null);
  const [loading, setLoading] = useState(true);
  const { reset, isComplete, addArgument, setSummary, setComplete } =
    useDebateStore();

  useEffect(() => {
    reset();

    const fetchDebate = async () => {
      try {
        const data = await debateApi.getDebate(debateId);
        setDebate(data);

        // Hydrate store with initial data if available
        if (data.arguments && data.arguments.length > 0) {
          data.arguments.forEach((arg) => addArgument(arg));
        }
        if (data.summary) {
          setSummary(data.summary);
        }
        if (data.status === "completed") {
          setComplete();
        }
      } catch (error) {
        console.error("Failed to fetch debate:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDebate();
  }, [debateId, reset, addArgument, setSummary, setComplete]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading debate...</p>
        </div>
      </div>
    );
  }

  if (!debate) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Debate not found</p>
          <Link href="/" className="text-blue-600 hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {debate.topic}
              </h1>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>{new Date(debate.created_at).toLocaleDateString()}</span>
                <span>•</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    debate.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {debate.status.charAt(0).toUpperCase() +
                    debate.status.slice(1)}
                </span>
              </div>
            </div>
            <Link
              href="/"
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-center"
            >
              Back to Debates
            </Link>
          </div>
        </div>

        {/* Main Interface */}
        <DebateView
          debateId={debateId}
          persona1={debate.persona_1}
          persona2={debate.persona_2}
        />

        {/* Voting Panel - Only shown when complete */}
        {(isComplete || debate.status === "completed") && (
          <div className="animate-fade-in">
            <VotingPanel
              debateId={debateId}
              persona1={debate.persona_1}
              persona2={debate.persona_2}
            />
          </div>
        )}
      </div>
    </main>
  );
}
