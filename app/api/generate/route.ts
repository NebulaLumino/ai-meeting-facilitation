import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert meeting facilitator and group process specialist with deep knowledge of agenda design, group dynamics, facilitation techniques, and inclusive meeting management. You help users create productive, engaging meetings that honor all participants' time and voice. Draw from Liberating Structures, the Harvard Business School negotiation and group dynamics research, and expert facilitation methodology. Be structured, inclusive, and practical. Format output with clear markdown headers and organized sections.`,
      },
      {
        role: "user",
        content: `Generate a comprehensive meeting facilitation package for the following meeting:

${input}

Please generate a complete meeting facilitation package including:

# Meeting Facilitation Guide

## 1. Optimized Meeting Agenda
A time-structured agenda with specific activities, time allocations, and transitions.

## 2. Pre-Meeting Checklist
What to prepare and send before the meeting for maximum productivity.

## 3. Facilitation Techniques for This Meeting Type
Specific facilitation methods suited to this meeting goal and participant group.

## 4. Participant Engagement Strategies
How to ensure quieter voices are heard and dominant voices don't take over.

## 5. If Discussion Gets Stuck
Interventions to use when conversation stalls, goes off track, or becomes conflictual.

## 6. Decision-Making Framework
How decisions will be made (consensus, vote, leader decides) and how to make that clear.

## 7. Closing & Follow-Through
How to end the meeting with clear action items, owners, and deadlines.

## 8. Virtual/Hybrid Adaptations
Adjustments if this meeting is remote or has remote participants.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
