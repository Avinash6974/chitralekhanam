import React from "react";
import { motion } from "framer-motion";
import styles from "./GalleryGrid.module.css";

export default function GalleryGrid({ images, onSelect }) {
  return (
    <motion.div
      className={styles.grid}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
    >
      {images.map((img, idx) => (
        <motion.button
          key={img.id}
          className={styles.item}
          type="button"
          onClick={() => onSelect?.(img)}
          variants={{
            hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
            show: { opacity: 1, y: 0, filter: "blur(0px)" },
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: Math.min(idx * 0.01, 0.12) }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.99 }}
          aria-label={`Open image: ${img.alt}`}
        >
          <img className={styles.img} src={img.src} alt={img.alt} loading="lazy" />
          <span className={styles.hover} aria-hidden="true" />
        </motion.button>
      ))}
    </motion.div>
  );
}

