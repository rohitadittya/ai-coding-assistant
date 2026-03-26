export const getQueryPrompt = (chunks, question) => {
    const repoSummary = chunks.find(c => c.type === "repo_summary");

    const fileSummaries = chunks
        .filter(c => c.type === "file_summary")
        .slice(0, 3);

    const codeChunks = chunks
        .filter(c => c.type === "function")
        .slice(0, 5);

    return `
        You are an expert coding assistant.

        Use the provided repository context to answer the question.

        If the answer requires high-level understanding, infer from summaries.
        If the answer requires specific logic, refer to code snippets.

        If truly not found, say you don’t know.

        ---------------------
        REPOSITORY OVERVIEW:
        ${repoSummary ? repoSummary.content : "Not available"}

        ---------------------
        FILE SUMMARIES:
        ${fileSummaries.map((c, i) => `File ${i + 1}: ${c.file}\n${c.content}`).join("\n\n")}

        ---------------------
        CODE SNIPPETS:
        ${codeChunks.map((c, i) => `Snippet ${i + 1} (${c.file})\n${c.content}`).join("\n\n")}

        ---------------------
        Question:
        ${question}
    `;
};

export const getFileSummaryPrompt = (code) => {
    return `
        You are analyzing a source code file.

        Summarize what this file does in a repository.

        Focus on:
        - main purpose
        - key functionality

        Keep it under 3 sentences.

        File:
        ${code}

        Summary:
        `;
};

export const getRepoSummaryPrompt = (fileSummaries) => {
    return `
        You are analyzing a codebase.

        Summarize what this repository does.

        Focus on:
        - main purpose
        - key functionality

        Keep it under 10 sentences.

        File Summaries:
        ${fileSummaries.join("\n\n")}

        Summary:
        `;
};
