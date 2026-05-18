"use client";

import { useState } from "react";
import styles from "./Navbar.module.css";

const navigationLinks = [
  { label: "Início", href: "#" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Agendar", href: "#agendar" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Navegação principal">
        <a className={styles.logo} href="#" onClick={closeMenu}>
          <span>D</span>
          <strong>Dental Prime</strong>
        </a>

        <div className={styles.desktopLinks}>
          {navigationLinks.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </div>

        <a className={styles.desktopCta} href="#agendar">
          Agendar avaliação
        </a>

        <button
          className={`${styles.menuButton} ${isOpen ? styles.menuButtonOpen : ""}`}
          type="button"
          onClick={() => setIsOpen((currentState) => !currentState)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div
        className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ""}`}
        id="mobile-menu"
      >
        {navigationLinks.map((link) => (
          <a href={link.href} key={link.label} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a className={styles.mobileCta} href="#agendar" onClick={closeMenu}>
          Agendar avaliação
        </a>
      </div>
    </header>
  );
}
