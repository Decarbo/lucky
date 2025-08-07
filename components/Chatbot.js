'use client';

import Head from 'next/head';
import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import '../styles/chatbot.css';

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((msgs) => [...msgs, { from: 'user', text: userMsg }]);
    setInput('');

    try {
      const res = await fetch('/api/Chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg })
      });
      const data = await res.json();
      if (res.ok) {
        setMessages((msgs) => [...msgs, { from: 'bot', text: data.reply }]);
      } else {
        setMessages((msgs) => [...msgs, { from: 'bot', text: data.error || 'Error from model.' }]);
      }
    } catch (err) {
      setMessages((msgs) => [...msgs, { from: 'bot', text: 'Network error.' }]);
    }
  };

  return (
    <>
      <Head>
        <title>Chatbot UI</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="bg-animated" />
      <div className="dots-bg" aria-hidden="true"></div>
      <div className="tech-bg" aria-hidden="true" />

      <div className="chatbox-container">
        <div className="chatbox">
          <div className="messages">
            {messages.map((msg, idx) =>
              msg.from === 'bot' ? (
                <div key={idx} className="message bot">
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
              ) : (
                <div key={idx} className="message user">{msg.text}</div>
              )
            )}
            <div ref={messagesEndRef} />
          </div>
          <form className="input-area" onSubmit={handleSend} autoComplete="off">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="chat-input"
            />
            <button type="submit" className="send-btn">Send</button>
          </form>
        </div>
      </div>
    </>
  );
}
