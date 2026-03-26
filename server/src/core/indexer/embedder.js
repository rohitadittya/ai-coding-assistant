import axios from "axios";
import dotenv from 'dotenv';

dotenv.config();

export const generateEmbeddings = async (text) => {
    try {
        const response = await axios.post(
            process.env.EMBEDDING_URL,
            {
                model: process.env.EMBEDDING_MODEL,
                input: text
            }
        );

        return response.data.embeddings[0];
    } catch (err) {
        console.error("Embedding failed:", err.message);
        return null;
    }
};