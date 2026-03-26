export const SUPPORTED_NODE_TYPES = [
    "function_declaration",
    "method_definition",
    "class_declaration",
    "arrow_function"
];

export const PATH_TO_IGNORE_WHILE_REPO_INDEXING = [
    "**/node_modules/**",
    "**/.git/**",
    "**/dist/**",
    "**/build/**",
    "**/.next/**",
    "**/coverage/**"
];

export const FILE_TYPES = {
    REPO_SUMMARY: "repo_summary",
    FILE_SUMMARY: "file_summary",
    FUNCTION: "function"
};
