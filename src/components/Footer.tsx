import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoLeaf}>✦</span>
              Cafenza
            </Link>
            <p className={styles.tagline}>
              Handcrafted coffee, warm ambiance,<br />and moments worth remembering.
            </p>
          </div>

          <div className={styles.navGroup}>
            <h4 className={styles.navTitle}>Pages</h4>
            <ul className={styles.navList}>
              {['Home', 'About', 'Menu', 'Reservation', 'Blog'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className={styles.navLink}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.navGroup}>
            <h4 className={styles.navTitle}>Legal</h4>
            <ul className={styles.navList}>
              <li><Link href="#" className={styles.navLink}>Terms &amp; Conditions</Link></li>
              <li><Link href="#" className={styles.navLink}>Privacy Policy</Link></li>
            </ul>
          </div>

          <div className={styles.navGroup}>
            <h4 className={styles.navTitle}>Hours</h4>
            <ul className={styles.navList}>
              <li className={styles.infoItem}>🕐 Open Daily</li>
              <li className={styles.infoItem}>8AM – 11PM</li>
            </ul>
          </div>
        </div>

        <hr className={styles.divider} />

        <div className={styles.bottom}>
          <p className={styles.copy}>All rights reserved by @Cafenza</p>
          <p className={styles.credit}>Designed with care for coffee lovers</p>
        </div>
      </div>
    </footer>
  );
}
