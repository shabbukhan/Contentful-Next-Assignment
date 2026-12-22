
"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Header.module.scss";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>

        {/* Logo */}
        <Link
          href="/"
          className={styles.logo}
          onClick={closeMenu}
        >
          <span className={styles.logoMark}>C</span>
          <span>contentful</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation */}
        <nav
          className={`${styles.navigation} ${
            menuOpen ? styles.navigationOpen : ""
          }`}
        >
          <Link
            href="/products"
            className={styles.navLink}
            onClick={closeMenu}
          >
            Our Products
          </Link>
        </nav>

      </div>
    </header>
  );
}
