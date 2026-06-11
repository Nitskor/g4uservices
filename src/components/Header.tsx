import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logoLink} aria-label="G4U Security Services — Home">
          <Image
            src="/g4u-logo.png"
            alt="G4U Security Services Pvt Ltd"
            width={830}
            height={313}
            priority
            className={styles.logo}
          />
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <Link href="/#services" className={styles.navLink}>
            Services
          </Link>
          <Link href="/#why-g4u" className={styles.navLink}>
            Why G4U
          </Link>
          <Link href="/contact" className={styles.cta}>
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
