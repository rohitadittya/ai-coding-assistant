import { SUPPORTED_NODE_TYPES } from "../../utils/codingAssistantConstants.js";

export const extractChunks = (tree, code) => {
    if (!tree) return [];

    const chunks = [];

    function visitNode(node) {
        if (
            SUPPORTED_NODE_TYPES.includes(node.type)
        ) {
            const content = code.slice(node.startIndex, node.endIndex);

            let name = null;
            const nameNode = node.childForFieldName("name");

            if (nameNode) {
                name = code.slice(nameNode.startIndex, nameNode.endIndex);
            }

            chunks.push({
                type: node.type,
                functionName: name,
                content
            });
        }

        for (const child of node.children) {
            visitNode(child);
        }
    };

    visitNode(tree.rootNode);

    return chunks;
}