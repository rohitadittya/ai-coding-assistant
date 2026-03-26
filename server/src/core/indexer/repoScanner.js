import { glob } from "glob";
import { PATH_TO_IGNORE_WHILE_REPO_INDEXING } from "../../utils/codingAssistantConstants.js";

export const scanRepository = async (repoPath) => {
    const files = await glob("**/*.{js,ts,jsx,tsx,py,java,go}", {
        cwd: repoPath,
        absolute: true,
        ignore: PATH_TO_IGNORE_WHILE_REPO_INDEXING
    });

    console.log("Scanned files:", files);

    return files;
}
