"use client";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#", key: "home" },
  { name: "About", href: "#about", key: "about" },
  { name: "Study Material", href: "#study", key: "study" },
  { name: "Chatbot", href: "#chatbot", key: "chatbot" },
  { name: "Contact", href: "#contact", key: "contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  return (
    <nav className="navbar">
      <div className="logo">LUCKY NET</div>
      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.key}>
            <a
              href={link.href}
              className={`nav-link${active === link.key ? " active" : ""}`}
              onClick={() => setActive(link.key)}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav-search">
        <FaSearch className="search-icon" />
        <input type="text" placeholder="Search..." className="search-input" />
      </div>
    </nav>
  );
}
