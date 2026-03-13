export async function getAIHint(params: {
  exerciseInstructions: string;
  studentCode: string;
  errorMessage?: string;
  language: string;
  grade: number;
}): Promise<string> {
  try {
    const response = await fetch("/api/hints", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      return "Take another look at the instructions — you're closer than you think!";
    }

    const data = await response.json();
    return data.hint;
  } catch {
    return "Keep trying! Read through your code one more time.";
  }
}
