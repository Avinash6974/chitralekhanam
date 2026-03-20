import React from "react";
import { motion } from "framer-motion";
import styles from "./WhatsAppButton.module.css";
import { buildWhatsAppLink } from "../../utils/whatsapp";

export default function WhatsAppButton() {
  const href = buildWhatsAppLink(
    "Namaste, I would like to know more about Chirtalekhanam."
  );

  return (
    <div className={styles.container}>
      <motion.a
        className={styles.fab}
        href={href}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Chat with us to learn or buy art"
      >
        <span className={styles.pulse} aria-hidden="true" />
        <span className={styles.icon} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M20.5 11.9a8.5 8.5 0 0 1-12.9 7.3L3.5 20.5l1.4-4.0A8.5 8.5 0 1 1 20.5 11.9Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M9.3 9.1c.2-.5.5-.5.8-.5h.7c.2 0 .5.1.6.4l.7 1.7c.1.3.1.5 0 .7l-.5.6c-.2.2-.2.5 0 .7.5.7 1.2 1.3 1.9 1.8.2.2.5.2.7 0l.7-.5c.2-.2.5-.1.7 0l1.7.7c.3.1.4.4.4.6v.7c0 .3 0 .6-.5.8-.7.4-2 .5-4.3-.9-2.3-1.4-3.8-3.8-4.2-4.5-.4-.7-.3-1.3-.1-1.8Z"
              fill="currentColor"
            />
          </svg>
        </span>
        <span className={styles.text}>WhatsApp</span>
      </motion.a>
      <div className={styles.tooltip} role="tooltip">
        Chat with us to learn or buy art
      </div>
    </div>
  );
}

