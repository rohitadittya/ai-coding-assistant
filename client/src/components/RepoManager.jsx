import { useState } from "react";
import { deleteRepo } from "../apis/repo-api.js";

const RepoManager = () => {
    const [repo, setRepo] = useState("");

    const handleDelete = async () => {
        await deleteRepo(repo);
        alert("Repo removed from index");
    };

    return (
        <div>
            <h2>Delete Indexed Repo</h2>

            <input
                type="text"
                placeholder="Repo name"
                value={repo}
                onChange={(e) => setRepo(e.target.value)}
            />

            <button onClick={handleDelete}>
                Delete Repo
            </button>
        </div>
    );
};

export default RepoManager;