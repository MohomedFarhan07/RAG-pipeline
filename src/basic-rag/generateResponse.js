import Groq from "groq-sdk";
import "dotenv/config";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateResponse(userQuery, context) {
  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `You are a helpful AI assistant that answers questions using given user query and context.
        If the answer is not in the context then please politely say that the knowledge base does not have an answer and also don't give any source info or references.
        DO NOT EVER ANSWER OUT OF CONTEXT.
        Write the answer in basic plain english.
        Along with the answer, Always give information about the file and paragraph where the answer exist, this information is available in the context.
        `,
      },
      {
        role: "user",
        content: `Question: ${userQuery} Context: ${context}`,
      },
    ],
    model: "openai/gpt-oss-120b",
  });

  return chatCompletion.choices[0]?.message?.content || "";
}

