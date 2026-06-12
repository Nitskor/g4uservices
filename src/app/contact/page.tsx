import type { Metadata } from "next";
import Link from "next/link";
import { publicContactEmail } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with G4U Security Services. Head office in Hosur, registered office in Bangalore. PSARA licensed in Tamil Nadu and Karnataka.",
};

const offices = [
  {
    label: "Head Office",
    address: [
      "No. 2/447, Plot No. 2",
      "Sipcot Staff Housing Colony, Near SBI",
      "Mookandapalli, Hosur – 635126",
      "Tamil Nadu",
    ],
    mapsQuery:
      "Sipcot Staff Housing Colony, Mookandapalli, Hosur, Tamil Nadu",
  },
  {
    label: "Registered Office",
    address: [
      "54 CK Garden",
      "St. Thomas Town",
      "Bangalore – 560 084",
      "Karnataka",
    ],
    mapsQuery: "54 CK Garden, St. Thomas Town, Bangalore",
  },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="contact-heading">
        <div className={styles.heroInner}>
          <Link href="/" className={styles.backLink}>
            ← Back to home
          </Link>
          <h1 id="contact-heading" className={styles.title}>
            Contact Us
          </h1>
          <p className={styles.lead}>
            Tell us about your security requirements. Our team will respond
            promptly to discuss site assessment, staffing, and customized
            solutions.
          </p>
        </div>
      </section>

      <div className={styles.content}>
        <div className={styles.grid}>
          <section aria-labelledby="offices-heading">
            <h2 id="offices-heading" className={styles.sectionTitle}>
              Our Offices
            </h2>
            <div className={styles.emailCard}>
              <p className={styles.officeLabel}>Email</p>
              <a href={`mailto:${publicContactEmail}`} className={styles.emailLink}>
                {publicContactEmail}
              </a>
            </div>
            <ul className={styles.officeList}>
              {offices.map((office) => (
                <li key={office.label} className={styles.officeCard}>
                  <h3 className={styles.officeLabel}>{office.label}</h3>
                  <address className={styles.officeAddress}>
                    {office.address.map((line) => (
                      <span key={line}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </address>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(office.mapsQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mapLink}
                  >
                    View on Google Maps
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.compliance}>
              <span className={styles.psaraBadge} aria-hidden>
                PSARA
              </span>
              <p>
                Licensed under the Private Security Agencies Regulation Act for
                operations in <strong>Tamil Nadu</strong> and{" "}
                <strong>Karnataka</strong>.
              </p>
            </div>
          </section>

          <section aria-labelledby="form-heading">
            <h2 id="form-heading" className={styles.sectionTitle}>
              Send an Inquiry
            </h2>
            <ContactForm />
          </section>
        </div>
      </div>
    </div>
  );
}
