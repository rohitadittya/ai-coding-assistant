    import { useState } from "react";
    import { indexRepo } from "../apis/repo-api";

    const RepoIndexer = () => {
        const [path, setPath] = useState("");

        const handleRepoPath = async (e) => {
            try {
                await indexRepo(path);
                alert("Repository indexed successfully!");
            }
            catch (error) {
                console.error("Error indexing repository:", error);
                alert("Failed to index repository. Please check the console for details.");
            }
        };

        return (
            <div>

                <h2>Index Repository</h2>

                <input
                    type="text"
                    placeholder="Enter repository path"
                    value={path}
                    onChange={(e) => setPath(e.target.value)}
                    style={{ width: 400 }}
                />

                <button onClick={handleRepoPath}>
                    Index Repo
                </button>

            </div>
        )
    };

    export default RepoIndexer;