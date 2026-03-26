import client from "../../config/weaviate.js";

export const storeChunk = async (chunk, embedding, file, repo, type, language = "unknown") => {
    await client.data.
        creator()
        .withClassName("CodeChunk")
        .withProperties({
            content: chunk,
            file: file,
            repo: repo,
            language: language,
            type: type,
        })
        .withVector(embedding)
        .do();
};

export const storeChunksBatch = async (chunksWithEmbedding, file, repo, type, language = "unknown") => {
    const batch = client.batch.objectsBatcher();

    chunksWithEmbedding.forEach((batchData) => {
        batch.withObject({
            class: "CodeChunk",
            properties: {
                content: batchData.content,
                file: file,
                repo: repo,
                language: language,
                type: type,
            },
            vector: batchData.embedding
        });
    });

    await batch.do();
};