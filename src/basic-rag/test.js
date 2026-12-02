import { loadDocuments } from "./loadDocuments.js";

const filePath = "./src/docs/sam.txt";

const data = await loadDocuments(filePath);

console.log("Loaded data:", data);
console.log("Data type:", typeof data);