import { useState } from "react";
import ProductList from "./components/ProductList";
import Chatbox from "./components/Chatbox";
import "./styles/theme.css";
import "./styles/layout.css";
import "./styles/productlist.css";
import "./styles/chat.css";

export default function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <div className="navbar">
        <div className="nav-title">SHOPVERSE</div>

        <input
          className="search"
          placeholder="Search phones..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="neon-btn">AI Help</button>
      </div>

      <div className="page">
        <div className="main-col">
          <ProductList search={search} />
        </div>

        <div className="chat-col show">
          <Chatbox />
        </div>
      </div>
    </>
  );
}
