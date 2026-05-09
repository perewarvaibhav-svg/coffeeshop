'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoLeaf}>✦</span>
          Cafenza
        </Link>

        <nav className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {['About', 'Menu', 'Blog'].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className={styles.link}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </nav>

        <Link href="#reservation" className={styles.reserveBtn}>
          Reserve
        </Link>

        <button
          className={styles.hamburger}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
        </button>
      </div>
    </header>
  );
}
