import google.generativeai as genai
import os
from typing import List, Dict


class DebateEngine:
    def __init__(self):
        genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
        self.model = genai.GenerativeModel("gemini-2.0-flash")

        self.personas = {
            "Pragmatist": {
                "description": "Focuses on practical solutions and real-world applications",
                "tone": "grounded, evidence-based, cost-benefit focused",
            },
            "Idealist": {
                "description": "Emphasizes principles, values, and long-term vision",
                "tone": "aspirational, values-driven, philosophical",
            },
        }

    def generate_argument(
        self,
        topic: str,
        persona: str,
        round_num: int,
        conversation_history: List[Dict[str, str]],
    ) -> str:
        """Generate AI argument for a debate round"""
        persona_info = self.personas.get(persona, self.personas["Pragmatist"])

        system_instruction = f"""You are {persona}, a debate participant. 
{persona_info['description']}. Your tone is {persona_info['tone']}.

Rules:
- Keep arguments between 100-300 words
- Be respectful but firm in your position
- Use specific examples and reasoning
- Address opponent's points directly
- Stay on topic: {topic}
- Round {round_num} of 5"""

        # Build conversation context
        conversation_text = ""
        for entry in conversation_history:
            role = "You" if entry["persona"] == persona else "Opponent"
            conversation_text += f"\n{role}: {entry['content']}\n"

        # Create prompt
        if round_num == 1:
            prompt = f"{system_instruction}\n\nTopic: {topic}\n\nPresent your opening argument on this topic."
        else:
            prompt = f"{system_instruction}\n\nConversation so far:{conversation_text}\n\nRespond to the previous argument and strengthen your position."

        # Generate response
        response = self.model.generate_content(
            prompt,
            generation_config=genai.types.GenerationConfig(
                max_output_tokens=500,
                temperature=0.7,
            ),
        )

        return response.text

    def generate_summary(self, topic: str, arguments: List[Dict]) -> str:
        """Generate debate summary"""
        args_formatted = "\n\n".join(
            [
                f"{arg['persona']} (Round {arg['round']}): {arg['content']}"
                for arg in arguments
            ]
        )

        summary_prompt = f"""Analyze this debate on "{topic}" and provide a comprehensive summary.

Arguments:
{args_formatted}

Provide a 150-250 word summary covering:
1. Main points from each side
2. Key areas of disagreement
3. Strongest arguments from each perspective
4. Overall debate quality

Be objective and balanced."""

        response = self.model.generate_content(
            summary_prompt,
            generation_config=genai.types.GenerationConfig(
                max_output_tokens=400,
                temperature=0.5,
            ),
        )

        return response.text
