"use client";

import { useEffect, useRef } from "react";
import { useDebateStore } from "@/app/lib/store";
import { debateApi } from "@/app/lib/api";
import { WebSocketMessage } from "@/app/lib/types";
import ArgumentBubble from "@/app/components/argument-bubble";
import { motion } from "framer-motion";

interface DebateViewProps {
  debateId: string;
  persona1: string;
  persona2: string;
}

export default function DebateView({
  debateId,
  persona1,
  persona2,
}: DebateViewProps) {
  const {
    arguments: args,
    summary,
    isComplete,
    addArgument,
    setSummary,
    setComplete,
    setError,
  } = useDebateStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Connect to WebSocket
    const ws = debateApi.connectWebSocket(debateId);
    wsRef.current = ws;

    ws.onmessage = (event) => {
      const data: WebSocketMessage = JSON.parse(event.data);

      if (data.type === "argument") {
        addArgument({
          id: data.id!,
          debate_id: debateId,
          persona: data.persona!,
          content: data.content!,
          round: data.round!,
          created_at: data.created_at!,
        });
      } else if (data.type === "summary") {
        setSummary(data.content!);
      } else if (data.type === "complete") {
        setComplete();
      } else if (data.type === "error") {
        setError(data.message || "An error occurred");
      }
    };

    ws.onerror = () => {
      setError("WebSocket connection error");
    };

    ws.onclose = () => {
      console.log("WebSocket closed");
    };

    return () => {
      ws.close();
    };
  }, [debateId]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [args]);

  return (
    <div className="space-y-6">
      {/* Debate Header */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🤖</span>
            </div>
            <div>
              <div className="font-bold text-blue-900">{persona1}</div>
              <div className="text-xs text-gray-600">
                Practical & Evidence-Based
              </div>
            </div>
          </div>

          <div className="text-2xl font-bold text-gray-400">VS</div>

          <div className="flex items-center gap-3">
            <div>
              <div className="font-bold text-purple-900 text-right">
                {persona2}
              </div>
              <div className="text-xs text-gray-600 text-right">
                Aspirational & Principled
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🤖</span>
            </div>
          </div>
        </div>
      </div>

      {/* Arguments Container */}
      <div
        ref={scrollRef}
        className="bg-white rounded-xl shadow-md p-6 min-h-[600px] max-h-[800px] overflow-y-auto"
      >
        {args.length === 0 && !isComplete && (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="animate-pulse text-6xl mb-4">⏳</div>
            <p className="text-gray-600 text-lg">Debate starting...</p>
            <p className="text-gray-500 text-sm mt-2">
              The AIs are preparing their arguments
            </p>
          </div>
        )}

        {args.map((arg) => (
          <ArgumentBubble
            key={arg.id}
            argument={arg}
            isLeft={arg.persona === persona1}
          />
        ))}

        {/* Summary */}
        {summary && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-gray-300 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-4 text-center">
              📊 Debate Summary
            </h3>
            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
              {summary}
            </p>
          </motion.div>
        )}

        {isComplete && (
          <div className="text-center mt-6">
            <p className="text-green-600 font-semibold text-lg">
              ✓ Debate Complete
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
