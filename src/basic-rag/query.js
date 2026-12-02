import { buildContext } from "./buildContext.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { generateResponse } from "./generateResponse.js";

const query = "When and where was sam altman born?";

const [ embedding ] = await createEmbeddings([query]);


const releventChunks = await retrieveChunks(embedding);

const context = buildContext(releventChunks)

const response = await generateResponse(query, context);

console.log("Response:", response);