import { buildContext } from "./buildContext.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { generateResponse } from "./generateResponse.js";

const query = "Who built Anthropic";

const [ embedding ] = await createEmbeddings([query]);

// vector search - cosine similarity
const releventChunks = await retrieveChunks(embedding);

// Key word search - BM25

// RRF

const context = buildContext(releventChunks)

const response = await generateResponse(query, context);

console.log("Response:", response);