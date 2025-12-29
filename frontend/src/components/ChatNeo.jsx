import { useState } from "react";
import axios from "axios";

export default function ChatNeo() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  async function send() {
    if (!input.trim()) return;

    const user = { role: "user", content: input };
    setMessages(m => [...m, user]);

    const res = await axios.post("http://localhost:5000/api/chat/neo", {
      message: input
    });

    setMessages(m => [...m, { role: "assistant", content: res.data.reply }]);
    setInput("");
  }

  return (
    <div className="neo-chat">
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={msg.role}>
            {msg.content}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input 
          value={input}
          onChange={(e)=>setInput(e.target.value)}
          placeholder="Ask Neo..."
        />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}
