import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Page from "../../components/Motion/Page";
import ui from "../../styles/ui.module.css";
import styles from "./Contact.module.css";
import { openWhatsApp } from "../../utils/whatsapp";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const mapSrc = useMemo(() => {
    // Static embed to keep it working with placeholders without API keys
    return "https://www.google.com/maps?q=India&output=embed";
  }, []);

  function onSubmit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <Page
      title="Contact"
      subtitle="Share your message, book a class, or enquire about an artwork. We respond quickly on WhatsApp."
    >
      <div className={styles.grid}>
        <div className={`${ui.panel} ${styles.formCard}`}>
          <h2 className={styles.h2}>Send a message</h2>
          <p className={styles.p}>
            This is a demo form (no backend). For immediate response, use WhatsApp.
          </p>
          <form className={styles.form} onSubmit={onSubmit}>
            <label className={styles.label}>
              <span>Name</span>
              <input
                className={styles.input}
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Your name"
                required
              />
            </label>
            <label className={styles.label}>
              <span>Email</span>
              <input
                className={styles.input}
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                required
              />
            </label>
            <label className={styles.label}>
              <span>Message</span>
              <textarea
                className={styles.textarea}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell us what you're looking for..."
                required
                rows={5}
              />
            </label>

            <div className={styles.actions}>
              <motion.button
                type="submit"
                className={`${ui.btn} ${ui.btnPrimary}`}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
              <button
                type="button"
                className={ui.btn}
                onClick={() =>
                  openWhatsApp("Namaste, I want to chat with Chirtalekhanam.")
                }
              >
                WhatsApp Chat
              </button>
            </div>

            {sent && <div className={styles.toast}>Message captured (demo). Thank you.</div>}
          </form>
        </div>

        <div className={styles.side}>
          <div className={`${ui.panel} ${styles.details}`}>
            <h2 className={styles.h2}>Studio details</h2>
            <div className={styles.kv}>
              <div className={styles.k}>Email</div>
              <div className={styles.v}>hello@chirtalekhanam.in</div>
              <div className={styles.k}>Phone</div>
              <div className={styles.v}>+91 99999 99999</div>
              <div className={styles.k}>Hours</div>
              <div className={styles.v}>Mon–Sat • 10:00–18:00</div>
              <div className={styles.k}>Address</div>
              <div className={styles.v}>Heritage Lane, Kala District, India</div>
            </div>
          </div>

          <div className={`${ui.panel} ${styles.map}`}>
            <div className={styles.mapHead}>
              <div>
                <div className={styles.mapTitle}>Find us</div>
                <div className={styles.mapSub}>Google Maps embed</div>
              </div>
              <button
                className={`${ui.btn} ${styles.mapBtn}`}
                type="button"
                onClick={() =>
                  openWhatsApp(
                    "Namaste, can you share the studio location and how to reach?"
                  )
                }
              >
                Ask directions on WhatsApp
              </button>
            </div>
            <iframe
              className={styles.iframe}
              title="Google Maps"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </Page>
  );
}

