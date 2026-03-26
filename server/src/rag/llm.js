import axios from "axios";

export const askLLM = async (prompt) => {
    const response = await axios.post(
        process.env.CONVERSATIONAL_URL,
        {
            model: process.env.CONVERSATIONAL_MODEL,
            prompt: prompt,
            stream: false,
            options: {
                temperature: 0.2,
                num_ctx: 8192
            }
        }
    );

    return response.data.response;
}