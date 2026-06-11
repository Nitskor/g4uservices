import Link from "next/link";
import styles from "./page.module.css";

const heroHighlights = [
  { value: "20+", label: "Years of security excellence" },
  { value: "PSARA", label: "Licensed in Tamil Nadu & Karnataka" },
  { value: "80+", label: "Years combined leadership experience" },
  { value: "IAF", label: "Led by retired Air Force officers" },
];

const pillars = [
  {
    badge: "20+ yrs",
    title: "Proven Security Excellence",
    text: "Our operational experience brings proven processes, disciplined leadership and commitment to protecting what matters most.",
  },
  {
    badge: "Defence",
    title: "Led by Defence Discipline",
    text: "Our leadership by ex-Air Force officers ensures that precision, professionalism, and preparedness are part of our everyday culture.",
  },
  {
    badge: "100%",
    title: "Statutory Compliance",
    text: "From an up-to-date PSARA License to GST, EPF and ESI filings, we are a fully compliant organization, ensuring total transparency and peace of mind.",
  },
  {
    badge: "People",
    title: "People first. Protection always.",
    text: "Through PF, ESI, WCA cover and disciplined training, we ensure our people stay secure, skilled and committed to every customer's safety.",
  },
];

const services = [
  "Industrial Security Services",
  "Facility Support Services",
  "Mobile Patrolling",
  "Ceremonial Guards for Events and Occasions",
  "Security Consultancy Services",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Established 2003 · Private Limited since 2005</p>
            <h1 id="hero-heading" className={styles.heroTitle}>
              Discipline. Reliability. Integrity.
            </h1>
            <p className={styles.heroLead}>
              Over twenty years of security excellence, led by retired Indian Air
              Force officers with eighty years of combined operational experience.
            </p>
            <div className={styles.heroActions}>
              <Link href="/contact" className={styles.primaryBtn}>
                Request a Consultation
              </Link>
              <a href="#services" className={styles.secondaryBtn}>
                View Our Services
              </a>
            </div>
          </div>
          <aside className={styles.heroHighlights} aria-label="Key highlights">
            <ul className={styles.highlightList}>
              {heroHighlights.map((item) => (
                <li key={item.value} className={styles.highlightItem}>
                  <span className={styles.highlightValue}>{item.value}</span>
                  <span className={styles.highlightLabel}>{item.label}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section
        id="why-g4u"
        className={styles.section}
        aria-labelledby="why-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Why G4U</span>
            <h2 id="why-heading" className={styles.sectionTitle}>
              What makes us different
            </h2>
          </div>
          <ul className={styles.pillarGrid}>
            {pillars.map((pillar) => (
              <li key={pillar.title} className={styles.pillarCard}>
                <span className={styles.pillarBadge}>{pillar.badge}</span>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarText}>{pillar.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="services"
        className={`${styles.section} ${styles.servicesSection}`}
        aria-labelledby="services-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabelLight}>Our Services</span>
            <h2 id="services-heading" className={styles.sectionTitleLight}>
              Comprehensive, customized security
            </h2>
            <p className={styles.sectionLeadLight}>
              Every assignment begins with an in-depth site assessment, followed
              by selection, verification, and custom training for your specific
              requirements.
            </p>
          </div>
          <ul className={styles.serviceList}>
            {services.map((service) => (
              <li key={service} className={styles.serviceItem}>
                {service}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.aboutStrip} aria-labelledby="about-heading">
        <div className={styles.aboutInner}>
          <div className={styles.aboutText}>
            <h2 id="about-heading" className={styles.aboutTitle}>
              About the company
            </h2>
            <p>
              <strong>G4U Security Services Pvt. Ltd.</strong> was established in
              2003 and incorporated as a Private Limited Company in 2005. Led by{" "}
              <strong>Wg Cdr. K. Janardanan</strong> and{" "}
              <strong>Wg Cdr. K. Koruthu</strong>, both retired Indian Air Force
              officers, the company brings over eighty years of combined
              experience in managing men, logistics, and operational strategy.
            </p>
            <p>
              Our brand is synonymous with discipline, reliability, and
              integrity — values that define every engagement, from industrial
              sites to ceremonial events.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.mission} aria-labelledby="mission-heading">
        <div className={styles.missionInner}>
          <blockquote className={styles.missionQuote}>
            <h2 id="mission-heading" className={styles.missionLabel}>
              Our Mission
            </h2>
            <p>
              To safeguard people, property, and productivity through
              disciplined, compliant, and people-centred security solutions that
              deliver peace of mind to every client.
            </p>
            <footer className={styles.missionAttribution}>
              — Wg Cdr. K. Janardanan and Wg Cdr. K. Koruthu
            </footer>
          </blockquote>
        </div>
      </section>

      <section className={styles.trust} aria-label="Compliance and licensing">
        <div className={styles.trustInner}>
          <div className={styles.psaraBadge} aria-hidden>
            PSARA
          </div>
          <p className={styles.trustText}>
            We hold a valid <strong>PSARA License</strong> (Private Security
            Agencies Regulation Act) for operations in{" "}
            <strong>Tamil Nadu and Karnataka</strong>, making us fully authorized
            and compliant under all statutory norms.
          </p>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="cta-heading">
        <div className={styles.ctaInner}>
          <h2 id="cta-heading" className={styles.ctaTitle}>
            Ready to secure your premises?
          </h2>
          <p className={styles.ctaText}>
            Speak with our team about industrial security, patrolling, ceremonial
            guards, or consultancy services.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
