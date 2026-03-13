import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { exerciseInstructions, studentCode, errorMessage, language, grade } =
      await request.json();

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Fallback: return a generic hint if no API key
      return NextResponse.json({
        hint: "Try reading the instructions again carefully. Look at each line of your code — is everything spelled correctly? Are all brackets and quotes matched?",
      });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        max_tokens: 200,
        messages: [
          {
            role: "system",
            content: `You are a friendly coding tutor for a ${grade}th grade student (age ${grade + 5}-${grade + 6}).
Give Socratic hints that guide the student toward the answer WITHOUT giving away the solution.
- Use simple, encouraging language
- Ask ONE guiding question
- Reference what they tried
- Keep it under 2 sentences
- Never show the actual code solution`,
          },
          {
            role: "user",
            content: `The student is working on this ${language} exercise:
---
${exerciseInstructions}
---

Their current code:
\`\`\`
${studentCode}
\`\`\`

${errorMessage ? `They got this error: ${errorMessage}` : "They're stuck and need a hint."}

Give a brief, encouraging Socratic hint.`,
          },
        ],
      }),
    });

    if (!response.ok) {
      return NextResponse.json({
        hint: "Hmm, let me think... Try checking your spelling and make sure all your parentheses and quotes are matched!",
      });
    }

    const data = await response.json();
    const hint =
      data.choices?.[0]?.message?.content ||
      "Take another look at the instructions — you're closer than you think!";

    return NextResponse.json({ hint });
  } catch {
    return NextResponse.json({
      hint: "Keep trying! Check your code carefully — every character matters in coding!",
    });
  }
}
