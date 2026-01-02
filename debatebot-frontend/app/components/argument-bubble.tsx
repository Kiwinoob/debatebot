"use client";

import { motion } from "framer-motion";
import { Argument } from "@/app/lib/types";

interface ArgumentBubbleProps {
  argument: Argument;
  isLeft: boolean;
}

export default function ArgumentBubble({
  argument,
  isLeft,
}: ArgumentBubbleProps) {
  const bgColor = isLeft ? "bg-blue-100" : "bg-purple-100";
  const textColor = isLeft ? "text-blue-900" : "text-purple-900";
  const borderColor = isLeft ? "border-blue-300" : "border-purple-300";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`flex ${isLeft ? "justify-start" : "justify-end"} mb-6`}
    >
      <div className={`max-w-2xl ${isLeft ? "mr-auto" : "ml-auto"}`}>
        <div
          className={`flex items-center gap-2 mb-2 ${
            isLeft ? "" : "justify-end"
          }`}
        >
          <span className="text-lg font-semibold">{argument.persona}</span>
          <span className="text-xs text-gray-500">Round {argument.round}</span>
        </div>
        <div
          className={`${bgColor} ${textColor} ${borderColor} border-2 rounded-2xl p-6 shadow-md`}
        >
          <p className="text-base leading-relaxed whitespace-pre-wrap">
            {argument.content}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
