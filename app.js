import { useState } from "react";

function App() {

  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  async function sendMessage() {

    const response = await fetch(
      "http://127.0.0.1:5000/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: message
        })
      }
    );

    const data = await response.json();

    setReply(data.reply);
  }

  return (
    <div style={{
      backgroundColor: "#0f172a",
      minHeight: "100vh",
      color: "white",
      padding: "40px",
      fontFamily: "Arial"
    }}>

      <h1>Vakya AI</h1>

      <input
        style={{
          width: "300px",
          padding: "10px",
          fontSize: "18px"
        }}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask Vakya..."
      />

      <button
        onClick={sendMessage}
        style={{
          marginLeft: "10px",
          padding: "10px"
        }}
      >
        Send
      </button>

      <div style={{
        marginTop: "30px",
        fontSize: "20px"
      }}>
        <strong>Vakya:</strong> {reply}
      </div>

    </div>
  );
}

export default App;