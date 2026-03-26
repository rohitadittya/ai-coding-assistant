import fs from "fs";

import { getParserByFilePath } from "../../utils/parserUtils.js";

export const parseFile = (filePath) => {
    const { parser, language } = getParserByFilePath(filePath);
    const code = fs.readFileSync(filePath, "utf8");

    return {
        tree: parser.parse(code),
        language,
    };
};