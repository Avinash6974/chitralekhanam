import React from "react";
import { motion } from "framer-motion";
import Page from "../../components/Motion/Page";
import Section from "../../components/Section/Section";
import ui from "../../styles/ui.module.css";
import styles from "./About.module.css";
import { openWhatsApp } from "../../utils/whatsapp";

export default function About() {
  return (
    <Page
      title="About"
      subtitle="A heritage-first school preserving Indian traditional arts with premium studio practice."
    >
      <div className={styles.hero}>
        <div className={styles.card}>
          <div className={styles.kicker}>Our Story</div>
          <h2 className={styles.h2}>
            Chirtalekhanam is a modern studio rooted in India’s cultural memory.
          </h2>
          <p className={styles.p}>
            We believe heritage thrives when taught with discipline, context, and
            the courage to refine. Our teaching celebrates line, rhythm, and
            symbolism—while training students to craft museum-grade work.
          </p>
          <div className={styles.row}>
            <div className={styles.point}>
              <div className={styles.pointTitle}>Cultural authenticity</div>
              <div className={styles.pointText}>
                Motifs, stories, and composition anchored in tradition.
              </div>
            </div>
            <div className={styles.point}>
              <div className={styles.pointTitle}>Premium technique</div>
              <div className={styles.pointText}>
                Layering, finishing, and presentation suited for collectors.
              </div>
            </div>
            <div className={styles.point}>
              <div className={styles.pointTitle}>Community</div>
              <div className={styles.pointText}>
                A studio culture that supports practice and personal style.
              </div>
            </div>
          </div>
          <motion.button
            type="button"
            className={`${ui.btn} ${ui.btnPrimary}`}
            whileTap={{ scale: 0.98 }}
            onClick={() =>
              openWhatsApp(
                "Namaste, I would like to know about classes and mentorship at Chirtalekhanam."
              )
            }
          >
            Talk to us on WhatsApp
          </motion.button>
        </div>

        <motion.div
          className={styles.imageCard}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <img
            className={styles.image}
            src="https://images.unsplash.com/photo-1520975721649-59531ff8f0f4?auto=format&fit=crop&w=1600&q=80"
            alt="Traditional art practice"
            loading="lazy"
          />
          <div className={styles.imageOverlay} aria-hidden="true" />
        </motion.div>
      </div>

      <Section
        eyebrow="Mission"
        title="Protect heritage. Elevate craft. Enable artists."
        description="We’re building a premium learning experience where Indian cultural aesthetics meet international design sensibility."
      >
        <div className={styles.missionGrid}>
          <div className={`${ui.panel} ${styles.mPanel}`}>
            <div className={styles.mTitle}>Teach with context</div>
            <div className={styles.mText}>
              Students learn the cultural roots behind every stroke—so the art
              remains respectful, meaningful, and alive.
            </div>
          </div>
          <div className={`${ui.panel} ${styles.mPanel}`}>
            <div className={styles.mTitle}>Craft with discipline</div>
            <div className={styles.mText}>
              Studio practice emphasizes line, spacing, and finish—helping artists
              build a distinctive, professional voice.
            </div>
          </div>
          <div className={`${ui.panel} ${styles.mPanel}`}>
            <div className={styles.mTitle}>Share with the world</div>
            <div className={styles.mText}>
              We support artists with presentation guidance so their work feels
              premium in any space—India or abroad.
            </div>
          </div>
        </div>
      </Section>
    </Page>
  );
}

