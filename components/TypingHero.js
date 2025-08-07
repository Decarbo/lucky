"use client";
import { useEffect, useState } from "react";

const phrases = [
  "AI COMPANION",
  "CAREER MENTOR",
  "FUTURE GUIDE",
  "MIND CARE",
  "SMART COUNSELOR",
];

export default function TypingHero() {
  const [displayed, setDisplayed] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    const currentPhrase = phrases[phraseIdx];
    if (!deleting && charIdx < currentPhrase.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentPhrase.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, 60);
    } else if (!deleting && charIdx === currentPhrase.length) {
      timeout = setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentPhrase.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, 30);
    } else if (deleting && charIdx === 0) {
      timeout = setTimeout(() => {
        setPhraseIdx((i) => (i + 1) % phrases.length);
        setDeleting(false);
      }, 400);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx]);

  useEffect(() => {
    setCharIdx(0);
    setDisplayed("");
  }, [phraseIdx]);

  return (
    <h1 className="glow-typing-text">{displayed}<span className="cursor">|</span></h1>
  );
}

