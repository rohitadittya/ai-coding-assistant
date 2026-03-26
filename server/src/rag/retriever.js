import client from "../config/weaviate.js";

export const searchCode = async (embedding) => {
    const result = await client.graphql
        .get()
        .withClassName("CodeChunk")
        .withFields("content file language type repo")
        .withNearVector({
            vector: embedding,
            distance: 0.7
        })
        .withLimit(15)
        .do();

    return result.data.Get.CodeChunk;
};