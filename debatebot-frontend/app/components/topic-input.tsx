"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { debateApi } from "@/app/lib/api";
import toast from "react-hot-toast";

export default function TopicInput() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (topic.length < 10) {
      toast.error("Topic must be at least 10 characters");
      return;
    }

    if (topic.length > 200) {
      toast.error("Topic must be less than 200 characters");
      return;
    }

    setLoading(true);
    try {
      const debate = await debateApi.createDebate(topic);
      toast.success("Debate created!");
      router.push(`/debate/${debate.id}`);
    } catch (error) {
      toast.error("Failed to create debate");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const suggestedTopics = [
    "Should AI replace human artists?",
    "Is remote work better than office work?",
    "Should social media be regulated?",
    "Is universal basic income feasible?",
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a debate topic (e.g., 'Should AI replace human teachers?')"
          className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none resize-none"
          rows={3}
          maxLength={200}
          disabled={loading}
        />

        <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
          <span>{topic.length}/200 characters</span>
          <span className="text-xs">
            {topic.length < 10
              ? `${10 - topic.length} more needed`
              : "✓ Ready!"}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || topic.length < 10}
        className="w-full px-6 py-4 text-lg font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Creating Debate...
          </span>
        ) : (
          "Start Debate 🎭"
        )}
      </button>

      <div className="mt-6">
        <p className="text-sm text-gray-600 mb-2">Suggested topics:</p>
        <div className="flex flex-wrap gap-2">
          {suggestedTopics.map((suggested) => (
            <button
              key={suggested}
              type="button"
              onClick={() => setTopic(suggested)}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
              disabled={loading}
            >
              {suggested}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}
