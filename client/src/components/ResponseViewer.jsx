
const ResponseViewer = ({ answer }) => {
    return (
        <div>
            <h2>AI Response</h2>
            <pre
                style={{
                    background: "#111",
                    color: "#0f0",
                    padding: 20,
                    borderRadius: 8,
                    whiteSpace: "pre-wrap",
                    wordWrap: "break-word",
                    overflowX: "auto",
                    maxWidth: "100%",
                    maxHeight: "60vh",
                    overflowY: "auto",
                    fontSize: "14px",
                    lineHeight: "1.6",
                    fontFamily: "'Fira Code', 'Courier New', monospace",
                    border: "1px solid #444",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
                    tabSize: 4,
                    textShadow: "0 0 5px #0f0",
                }}
            >
                {answer}
            </pre>
        </div>
    );
};

export default ResponseViewer;