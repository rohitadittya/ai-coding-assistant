import Parser from "tree-sitter";
import path from "path";
import JavaScript from "tree-sitter-javascript";
import Python from "tree-sitter-python";
import Java from "tree-sitter-java";
import Go from "tree-sitter-go";
import TypeScript from "tree-sitter-typescript";

const { typescript, tsx } = TypeScript;

const jsParser = new Parser();
jsParser.setLanguage(JavaScript);

const tsParser = new Parser();
tsParser.setLanguage(typescript);

const tsxParser = new Parser();
tsxParser.setLanguage(tsx);

const pyParser = new Parser();
pyParser.setLanguage(Python);

const javaParser = new Parser();
javaParser.setLanguage(Java);

const goParser = new Parser();
goParser.setLanguage(Go);

export const getParserByFilePath = (filePath) => {
    const ext = path.extname(filePath);
    let parser;
    let language = null;

    switch (ext) {
        case ".js":
        case ".jsx":
            parser = jsParser;
            language = "javascript";
            break;
        case ".ts":
            parser = tsParser;
            language = "typescript";
            break;
        case ".tsx":
            parser = tsxParser;
            language = "tsx";
            break;
        case ".py":
            parser = pyParser;
            language = "python";
            break;
        case ".java":
            parser = javaParser;
            language = "java";
            break;
        case ".go":
            parser = goParser;
            language = "go";
            break;
        default:
            console.warn(`Unsupported file type: ${ext}. Skipping ${filePath}`);
            return null;
    }

    return { parser, language };
};