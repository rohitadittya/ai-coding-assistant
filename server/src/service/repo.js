import fs from "fs";
import path from "path";

import { generateEmbeddings } from "../core/indexer/embedder.js";
import { searchCode } from "../rag/retriever.js";
import { getFileSummaryPrompt, getQueryPrompt, getRepoSummaryPrompt } from "../rag/promptBuilder.js";
import { askLLM } from "../rag/llm.js";
import { scanRepository } from "../core/indexer/repoScanner.js";
import { parseFile } from "../core/indexer/astParser.js";
import { extractChunks } from "../core/indexer/chunkExtractor.js";
import { storeChunk, storeChunksBatch } from "../core/vector/vectorStore.js";
import client from "../config/weaviate.js";
import { FILE_TYPES } from "../utils/codingAssistantConstants.js";

export const getLLMAnswer = async (req, res) => {
    const { question } = req.body;

    if (!question) {
        throw new Error({ message: "Question is required", status: 400 });
    }

    const queryEmbedding = await generateEmbeddings(question);
    const chunks = await searchCode(queryEmbedding);
    const prompt = getQueryPrompt(chunks, question);
    const answer = await askLLM(prompt);

    return answer;
};

const embedAndStoreFileSummary = async (payload) => {
    const { code, filePath, repoName, language } = payload;
    const fileSummary = await askLLM(getFileSummaryPrompt(code));
    const fileSummaryEmbedding = await generateEmbeddings(fileSummary);
    await storeChunk(
        fileSummary,
        fileSummaryEmbedding,
        filePath,
        repoName,
        FILE_TYPES.FILE_SUMMARY,
        language
    );

    return fileSummary;
};

const embedAndStoreRepoSummary = async (payload) => {
    const { fileSummaries, repoPath, repoName } = payload;
    const repoSummary = await askLLM(getRepoSummaryPrompt(fileSummaries));
    const repoSummaryEmbedding = await generateEmbeddings(repoSummary);
    await storeChunk(
        repoSummary,
        repoSummaryEmbedding,
        repoPath,
        repoName,
        FILE_TYPES.REPO_SUMMARY
    );
};

const embedAndStoreFileCodes = async (payload) => {
    const { chunks, filePath, repoName, language } = payload;

    const chunksWithEmbedding = await Promise.all(chunks.map(async (chunk) => {
        const embedding = await generateEmbeddings(chunk.content);
        return {
            content: chunk.content,
            embedding,
        };
    }));

    if (chunksWithEmbedding.length > 0) {
        await storeChunksBatch(
            chunksWithEmbedding,
            filePath,
            repoName,
            FILE_TYPES.FUNCTION,
            language
        );
    }
};

export const indexRepo = async (req, res) => {
    const { path: repoPath } = req.body;
    const fileSummaries = [];

    const repoName = path.basename(repoPath);
    const files = await scanRepository(repoPath);

    for (const filePath of files) {
        const code = await fs.promises.readFile(filePath, "utf8");
        const parsedData = parseFile(filePath);

        if (!parsedData) continue;

        const { tree, language } = parsedData;
        const chunks = extractChunks(tree, code);

        await embedAndStoreFileCodes({
            chunks,
            filePath,
            repoName,
            language
        });

        const fileSummary = await embedAndStoreFileSummary({
            code,
            filePath,
            repoName,
            language
        });

        fileSummaries.push(fileSummary);
    }

    await embedAndStoreRepoSummary({
        fileSummaries,
        repoPath,
        repoName
    });
};

export const deleteRepo = async (req, res) => {
    const { repo: repoPath } = req.body;
    const repoName = path.basename(repoPath);
    console.log("deleteRepo repo:", repoPath);

    return await client.batch
        .objectsBatchDeleter()
        .withClassName("CodeChunk")
        .withWhere({
            path: ["repo"],
            operator: "Equal",
            valueText: repoName.toString()
        })
        .do();
}