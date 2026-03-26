import { useState } from "react";
import { askQuestion } from "../apis/repo-api.js";

const RepoAssistant = ({ setAnswer }) => {

  const [question, setQuestion] = useState("");

  const handleAsk = async () => {
    const res = await askQuestion(question);
    setAnswer(res.data.answer);
  };

  return (
    <div>
      <h2>Ask About Repo</h2>

      <input
        type="text"
        placeholder="Ask a question about the code"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{ width: 400 }}
      />

      <button onClick={handleAsk}>
        Ask AI
      </button>
    </div>
  );
};

export default RepoAssistant;