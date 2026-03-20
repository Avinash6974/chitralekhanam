import React from "react";
import { motion } from "framer-motion";
import styles from "./FloatingMotifs.module.css";

export default function FloatingMotifs() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <motion.div
        className={`${styles.mandala} ${styles.one}`}
        animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`${styles.mandala} ${styles.two}`}
        animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`${styles.lotus} ${styles.three}`}
        animate={{ y: [0, -8, 0], opacity: [0.55, 0.75, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

