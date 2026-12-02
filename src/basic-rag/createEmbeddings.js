/* import { VoyageAIClient } from "voyageai";
import "dotenv/config";

const client = new VoyageAIClient({
  apiKey: process.env.VOYAGE_API_KEY,
});

export async function createEmbeddings(chunks, inputType = "document") {
  const embeddings = await client.embed({
    input: chunks,
    model: "voyage-4", 
    input_type: inputType,
  });

  return embeddings;
}

 */

import ollama from "ollama";

export async function createEmbeddings(chunks) {
  const response = await ollama.embed({
    model: "nomic-embed-text",
    input: chunks,
  });

  return response.embeddings;
}
