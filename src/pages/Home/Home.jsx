import React, { useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { NavLink } from "react-router-dom";
import Page from "../../components/Motion/Page";
import Section from "../../components/Section/Section";
import ArtworkCard from "../../components/ArtworkCard/ArtworkCard";
import DecorativeDivider from "../../components/DecorativeDivider/DecorativeDivider";
import FloatingMotifs from "../../components/Motifs/FloatingMotifs";
import styles from "./Home.module.css";
import ui from "../../styles/ui.module.css";
import { artworks } from "../../data/artworks";
import { openWhatsApp } from "../../utils/whatsapp";

export default function Home() {
  const featured = useMemo(() => artworks.slice(0, 3), []);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 520], [0, 42]);
  const heroScale = useTransform(scrollY, [0, 520], [1, 1.03]);

  return (
    <Page>
      <section className={styles.hero}>
        <FloatingMotifs />
        <div className={styles.heroInner}>
          <div className={styles.left}>
            <div className={ui.pill}>
              <span className={styles.dot} aria-hidden="true" />
              Heritage-first • Premium craft • Modern studio
            </div>

            <h1 className={styles.h1}>
              Learn India’s traditional arts with
              <span className={styles.grad}> international polish</span>.
            </h1>
            <p className={styles.lead}>
              Chirtalekhanam is a premium art school dedicated to Madhubani,
              Pattachitra, Warli, Kalamkari, and miniature traditions—taught with
              studio-grade technique, cultural depth, and a collector’s eye.
            </p>

            <div className={styles.ctaRow}>
              <motion.button
                type="button"
                className={`${ui.btn} ${ui.btnPrimary}`}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  openWhatsApp(
                    "Namaste, I want to enroll in a Chirtalekhanam course."
                  )
                }
              >
                Enquire on WhatsApp
              </motion.button>
              <NavLink className={ui.btn} to="/gallery">
                Explore Gallery
              </NavLink>
            </div>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <div className={styles.statNum}>6+</div>
                <div className={styles.statLbl}>Heritage styles</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNum}>Studio</div>
                <div className={styles.statLbl}>Premium guidance</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNum}>Worldwide</div>
                <div className={styles.statLbl}>Shipping support</div>
              </div>
            </div>
          </div>

          <motion.div
            className={styles.right}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div className={styles.heroCard} style={{ y: heroY, scale: heroScale }}>
              <div className={styles.heroImgWrap}>
                <img
                  className={styles.heroImg}
                  src={artworks[0].image}
                  alt={artworks[0].title}
                />
              </div>
              <div className={styles.heroCardBody}>
                <div className={styles.heroKicker}>Featured</div>
                <div className={styles.heroTitle}>{artworks[0].title}</div>
                <div className={styles.heroSub}>
                  Temple borders • Mandala accents • Collector finish
                </div>
                <div className={styles.heroCardActions}>
                  <NavLink to="/art" className={`${ui.btn} ${ui.btnPrimary}`}>
                    View Art Display
                  </NavLink>
                  <NavLink to="/shop" className={ui.btn}>
                    Shop via WhatsApp
                  </NavLink>
                </div>
              </div>
              <div className={styles.ornament} aria-hidden="true" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <DecorativeDivider />

      <Section
        eyebrow="Featured Artworks"
        title="Curated pieces with heritage detail"
        description="A few highlights from our studio collection—crafted for premium homes and galleries."
        actions={<NavLink className={ui.btn} to="/shop">View Shop</NavLink>}
      >
        <motion.div
          className={ui.gridCards}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {featured.map((a) => (
            <motion.div
              key={a.id}
              variants={{
                hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
                show: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ArtworkCard
                artwork={a}
                ctaLabel="Enquire on WhatsApp"
                onCta={(art) =>
                  openWhatsApp(`Namaste, I am interested in your artwork: ${art.title}.`)
                }
                onImageClick={() => {}}
              />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <DecorativeDivider compact />

      <Section
        eyebrow="Indian Art Heritage"
        title="A living lineage of symbols, stories, and sacred geometry"
        description="From Mithila’s Madhubani to Odisha’s Pattachitra, India’s art traditions carry mythology, ritual, and regional identity—expressed through pattern, color, and disciplined line."
      >
        <div className={styles.heritageGrid}>
          <motion.div
            className={`${ui.panel} ${styles.hPanel}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className={styles.hTitle}>Motif & meaning</div>
            <div className={styles.hText}>
              Lotus, diya, peacock, and mandala geometry appear as more than decoration—
              they carry auspicious symbolism and cultural memory.
            </div>
          </motion.div>
          <motion.div
            className={`${ui.panel} ${styles.hPanel}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <div className={styles.hTitle}>Line discipline</div>
            <div className={styles.hText}>
              Traditional forms reward patience—precise spacing, balanced compositions,
              and harmony between bold color and fine detail.
            </div>
          </motion.div>
          <motion.div
            className={`${ui.panel} ${styles.hPanel}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            <div className={styles.hTitle}>Museum-grade finish</div>
            <div className={styles.hText}>
              We teach archival materials, presentation, and a premium visual language—
              so heritage art feels timeless in modern spaces.
            </div>
          </motion.div>
        </div>

        <blockquote className={styles.quote}>
          <p>
            “Indian art is a sacred conversation between pattern and spirit—where every
            line remembers a story.”
          </p>
          <cite>— Chirtalekhanam Studio Note</cite>
        </blockquote>
      </Section>

      <DecorativeDivider />

      <Section
        eyebrow="About Chirtalekhanam"
        title="A school built to protect culture—without compromising craft"
        description="We teach technique, composition, and cultural context—so each piece feels authentic, refined, and contemporary."
        actions={<NavLink className={`${ui.btn} ${ui.btnPrimary}`} to="/about">Our story</NavLink>}
      >
        <div className={styles.split}>
          <motion.div
            className={`${ui.panel} ${styles.panel}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <h3 className={styles.h3}>Heritage-first curriculum</h3>
            <p className={styles.p}>
              Every module is rooted in Indian traditions—motifs, symbolism, and
              composition—while teaching modern finishing, framing, and presentation.
            </p>
          </motion.div>
          <motion.div
            className={`${ui.panel} ${styles.panel}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <h3 className={styles.h3}>Premium studio practice</h3>
            <p className={styles.p}>
              Learn layering, line discipline, color harmony, and archival materials—
              guided to produce gallery-ready work with confidence.
            </p>
          </motion.div>
          <motion.div
            className={`${ui.panel} ${styles.panel}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            <h3 className={styles.h3}>Collector-grade aesthetics</h3>
            <p className={styles.p}>
              We balance Indian cultural richness with international minimalism—
              making the art feel premium in any space.
            </p>
          </motion.div>
        </div>
      </Section>
    </Page>
  );
}

