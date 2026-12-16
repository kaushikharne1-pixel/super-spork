"use client";

import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Kaushik Harne home">
        <span className="brand-mark">KH.</span>
        <span className="brand-name">KAUSHIK M. HARNE</span>
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-navigation" aria-label="Toggle navigation">
        {open ? "Close" : "Menu"}
      </button>
      <nav id="primary-navigation" className={open ? "nav-links nav-open" : "nav-links"} aria-label="Primary navigation">
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#writing" onClick={() => setOpen(false)}>Writing</a>
        <a href="#marathi-writing" onClick={() => setOpen(false)}>Marathi</a>
        <a href="#themes" onClick={() => setOpen(false)}>Themes</a>
        <a href="#contact" className="nav-contact" onClick={() => setOpen(false)}>Get in touch ↗</a>
      </nav>
    </header>
  );
}
