import { useState } from "react";

import RepoIndexer from "./components/RepoIndexer";
import ResponseViewer from "./components/ResponseViewer";
import RepoManager from "./components/RepoManager";
import RepoAssistant from "./components/RepoAssistant";

function App() {

  const [answer, setAnswer] = useState("");

  return (
    <div style={{ padding: 40 }}>
      <h1>AI Coding Assistant</h1>

      <RepoIndexer />

      <hr />

      <RepoAssistant setAnswer={setAnswer} />

      <ResponseViewer answer={answer} />

      <hr />

      <RepoManager />

    </div>
  );
}

export default App;