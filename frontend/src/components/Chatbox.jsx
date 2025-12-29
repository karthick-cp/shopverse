import { useState } from "react";
import axios from "axios";

export default function Chatbox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  async function sendMessage() {
    if (!input.trim()) return;
    const userMsg = { sender: "you", text: input };
    setMessages(prev => [...prev, userMsg]);

    try {
      const res = await axios.post("http://localhost:5000/api/chat/ask", { message: input });
      const botMsg = { sender: "neo", text: res.data.reply || "..." };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: "neo", text: "Oops! I overheated 😵‍💫" }]);
    }

    setInput("");
  }

  return (
    <div className="chat-box">
      <div className="messages" style={{ maxHeight: 400, overflowY: "auto", padding: 12 }}>
        {messages.map((m,i)=>(
          <div key={i} style={{ margin: "8px 0", textAlign: m.sender === "you" ? "right" : "left" }}>
            <div style={{
              display: "inline-block",
              padding: "8px 12px",
              borderRadius: 12,
              background: m.sender === "you" ? "rgba(255,255,255,0.06)" : "linear-gradient(90deg,#111,#222)",
              color: "#fff"
            }}>{m.text}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, padding: 12 }}>
        <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Ask Neo..." style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: "rgba(255,255,255,0.03)", color: "#fff" }} />
        <button onClick={sendMessage} style={{ padding: "10px 14px", borderRadius: 10 }}>Send</button>
      </div>
    </div>
  );
}
