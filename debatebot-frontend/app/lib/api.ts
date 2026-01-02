import axios from "axios";
import { Debate, VoteCount } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const debateApi = {
  createDebate: async (topic: string): Promise<Debate> => {
    const { data } = await api.post("/api/debates/", { topic });
    return data;
  },

  getDebate: async (id: string): Promise<Debate> => {
    const { data } = await api.get(`/api/debates/${id}`);
    return data;
  },

  listDebates: async (skip = 0, limit = 20): Promise<Debate[]> => {
    const { data } = await api.get("/api/debates/", {
      params: { skip, limit },
    });
    return data;
  },

  castVote: async (debateId: string, persona: string): Promise<void> => {
    await api.post(`/api/debates/${debateId}/vote`, { persona_voted: persona });
  },

  getVotes: async (debateId: string): Promise<VoteCount> => {
    const { data } = await api.get(`/api/debates/${debateId}/votes`);
    return data;
  },

  connectWebSocket: (debateId: string): WebSocket => {
    const wsUrl = API_URL.replace("http", "ws");
    return new WebSocket(`${wsUrl}/api/debates/ws/${debateId}`);
  },
};
