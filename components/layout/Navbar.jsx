"use client";

import { useState } from "react";
import navigation from "@/data/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header">
      <div className="container navbar">
        <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">R</span><span>Revina.</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="primary-navigation">
          {menuOpen ? "✕" : "☰"}
        </button>
        <nav id="primary-navigation" className={menuOpen ? "nav active" : "nav"}>
          {navigation.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}