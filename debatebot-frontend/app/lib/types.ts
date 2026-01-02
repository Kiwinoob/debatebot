export interface Debate {
  id: string;
  topic: string;
  persona_1: string;
  persona_2: string;
  status: "pending" | "active" | "completed";
  winner: string | null;
  summary: string | null;
  created_at: string;
  completed_at: string | null;
  arguments?: Argument[];
}

export interface Argument {
  id: string;
  debate_id?: string;
  persona: string;
  content: string;
  round: number;
  created_at: string;
}

export interface VoteCount {
  persona_1: string;
  persona_2: string;
  persona_1_votes: number;
  persona_2_votes: number;
  total_votes: number;
  persona_1_percentage: number;
  persona_2_percentage: number;
}

export interface WebSocketMessage {
  type: "argument" | "summary" | "complete" | "error";
  id?: string;
  persona?: string;
  content?: string;
  round?: number;
  created_at?: string;
  message?: string;
}
