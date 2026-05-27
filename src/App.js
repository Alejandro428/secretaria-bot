// src/App.js
import React, { useState, useRef, useEffect } from "react";
import "./App.css";

const API_URL = process.env.REACT_APP_API_URL;

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  const chatRef = useRef(null);

  // Inicializar sessionId persistente
  useEffect(() => {
    let storedSession = localStorage.getItem("sessionId");
    if (!storedSession) {
      storedSession = crypto.randomUUID();
      localStorage.setItem("sessionId", storedSession);
    }
    setSessionId(storedSession);
  }, []);

  // Mensaje de bienvenida
  useEffect(() => {
    if (!sessionId) return;

    let called = false;
    const fetchWelcome = async () => {
      if (called) return;
      called = true;

      setIsTyping(true);
      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: "", sessionId })
        });

        const data = await response.json();
        if (data.response) addMessage(data.response, "bot");

      } catch (err) {
        console.error(err);
        addMessage("Error al conectar con el bot", "bot");
      } finally {
        setIsTyping(false);
      }
    };

    fetchWelcome();
  }, [sessionId]);

  const addMessage = (text, sender) => {
    setMessages(prev => [...prev, { text, sender }]);
  };

  // Auto-scroll al final del chat cuando llega un mensaje nuevo
  useEffect(() => {
    if (chatRef.current) {
      const el = chatRef.current;
      setTimeout(() => {
        el.scrollTop = el.scrollHeight;
      }, 50);
    }
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim() || !sessionId) return;

    addMessage(input, "user");
    const text = input;
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, sessionId }),
      });

      const data = await response.json();
      addMessage(data.response, "bot");

    } catch (err) {
      console.error(err);
      addMessage("Error al conectar con el bot", "bot");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="app">
      <header>
        <div className="header-content">
          <div className="logo-container">
            <img src="/mislata.png" alt="Logo CIPFP Mislata" className="logo" />
          </div>
          <div className="header-text">
            <h1>Secretaría Virtual</h1>
            <p>CIPFP Mislata</p>
          </div>
        </div>
      </header>

      <div className="chat-area">

        <div className="chat-wrapper">
          <div id="chat" ref={chatRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}

            {isTyping && (
              <div className="message bot typing">
                <span></span><span></span><span></span>
              </div>
            )}
          </div>
        </div>

        <div className="input-area">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Escribe tu consulta..."
            onKeyDown={e => { if (e.key === 'Enter') sendMessage(); }}
          />
          <button onClick={sendMessage}>Enviar</button>
        </div>

      </div>
    </div>
  );
}

export default App;