import client from "../config/weaviate.js";

const createSchema = async () => {
    const schema = {
        class: "CodeChunk",
        vectorizer: "none",
        properties: [
            {
                name: "content",
                dataType: ["text"]
            },
            {
                name: "file",
                dataType: ["text"]
            },
            {
                name: "language",
                dataType: ["text"]
            },
            {
                name: "functionName",
                dataType: ["text"]
            },
            {
                name: "repo",
                dataType: ["text"]
            },
            {
                name: "type",
                dataType: ["text"]
            }
        ]
    };

    await client.schema.classCreator().withClass(schema).do();

    console.log("Schema created successfully");
};

createSchema();
