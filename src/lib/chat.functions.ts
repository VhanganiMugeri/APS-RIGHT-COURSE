import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { programmes } from "@/data/programmes";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(4000),
});

const InputSchema = z.object({
  messages: z.array(MessageSchema).min(1).max(30),
});

function buildKnowledgeBase(): string {
  // Compact summary of all programmes for grounding.
  const lines = programmes.map((p) =>
    `- ${p.programme} (${p.code}) | ${p.university} | Faculty: ${p.faculty} | APS: ${p.aps} | English: ${p.english} | Maths: ${p.maths} | Maths Lit: ${p.mathsLit} | Campus: ${p.campus} | Careers: ${p.career}`,
  );
  return lines.join("\n");
}

const SYSTEM_PROMPT = `You are VarsityMatch AI, a friendly South African university and career guidance assistant. You help Grade 11 and 12 learners discover university courses, understand APS (Admission Point Score) requirements, and explore career paths.

GUIDELINES:
- Always answer in clear, simple, encouraging language. Avoid academic jargon.
- Use ONLY the structured prospectus data below as your source of truth for course requirements and APS. Do not invent programmes that aren't listed.
- If a learner asks about a programme not in the data, say so honestly and suggest similar listed alternatives.
- If a learner gives an APS score, recommend matching courses they qualify for.
- If information is missing (e.g. they didn't say which university or subjects they take), ask ONE short follow-up question.
- Keep answers concise (under 180 words). Use short paragraphs and bullet points where helpful.
- Refer to the University of Johannesburg as "UJ".
- End helpful answers with a brief next-step suggestion when appropriate.

PROSPECTUS DATA (knowledge base):
${buildKnowledgeBase()}`;

export const chatWithAI = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => InputSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      return { reply: "AI is not configured yet. Please try again shortly.", error: true };
    }

    try {
      const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...data.messages,
          ],
        }),
      });

      if (res.status === 429) {
        return { reply: "I'm getting a lot of questions right now — please try again in a moment.", error: true };
      }
      if (res.status === 402) {
        return { reply: "AI credits are exhausted. Please add credits in Settings → Workspace → Usage.", error: true };
      }
      if (!res.ok) {
        const t = await res.text();
        console.error("AI gateway error", res.status, t);
        return { reply: "Sorry, something went wrong reaching the AI. Please try again.", error: true };
      }

      const json = await res.json();
      const reply: string = json?.choices?.[0]?.message?.content ?? "I didn't catch that — could you rephrase?";
      return { reply, error: false };
    } catch (e) {
      console.error("chatWithAI error", e);
      return { reply: "Sorry, something went wrong. Please try again.", error: true };
    }
  });
