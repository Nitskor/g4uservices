import Link from "next/link";
import { publicContactEmail } from "@/lib/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <p className={styles.brand}>G4U Security Services Pvt. Ltd.</p>
            <p className={styles.tagline}>
              Discipline · Reliability · Integrity
            </p>
            <a href={`mailto:${publicContactEmail}`} className={styles.email}>
              {publicContactEmail}
            </a>
          </div>
          <div>
            <p className={styles.label}>Head Office</p>
            <address className={styles.address}>
              No. 2/447, Plot No. 2, Sipcot Staff Housing Colony, Near SBI,
              Mookandapalli, Hosur – 635126 (T.N.)
            </address>
          </div>
          <div>
            <p className={styles.label}>Registered Office</p>
            <address className={styles.address}>
              54 CK Garden, St. Thomas Town, Bangalore – 560 084
            </address>
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.compliance}>
            PSARA licensed for operations in Tamil Nadu and Karnataka
          </p>
          <Link href="/contact" className={styles.contactLink}>
            Get in touch →
          </Link>
        </div>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} G4U Security Services Pvt. Ltd.
        </p>
      </div>
    </footer>
  );
}
