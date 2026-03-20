import React from "react";
import { motion } from "framer-motion";
import styles from "./DecorativeDivider.module.css";

export default function DecorativeDivider({ compact = false }) {
  return (
    <motion.div
      className={`${styles.wrap} ${compact ? styles.compact : ""}`}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <div className={styles.line} />
    </motion.div>
  );
}

