import { loadDocuments } from "./loadDocuments.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { storeEmbeddings } from "./storeEmbeddings.js";

await indexDocuments("./src/docs/sam.txt");
await indexDocuments("./src/docs/musk.txt");
await indexDocuments("./src/docs/dario.txt");

async function indexDocuments(filePath) {
  // Load document
  const data = await loadDocuments(filePath);

  // Split document into chunks
  const chunks = chunkDocument(data);

  // Generate embeddings
  const embeddings = await createEmbeddings(chunks);

  // Store embeddings
  await storeEmbeddings(filePath, chunks, embeddings);
}
