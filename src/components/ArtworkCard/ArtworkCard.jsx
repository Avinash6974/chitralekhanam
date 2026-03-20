import React from "react";
import { motion } from "framer-motion";
import styles from "./ArtworkCard.module.css";

export default function ArtworkCard({
  artwork,
  ctaLabel = "Enquire on WhatsApp",
  onCta,
  onImageClick,
}) {
  return (
    <motion.article
      className={styles.card}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <button
        className={styles.media}
        type="button"
        onClick={() => onImageClick?.(artwork)}
        aria-label={`Preview ${artwork.title}`}
      >
        <div className={styles.frame} aria-hidden="true" />
        <img
          className={styles.img}
          src={artwork.image}
          alt={artwork.title}
          loading="lazy"
        />
        <div className={styles.overlay} aria-hidden="true" />
        <div className={styles.badges}>
          {artwork.tag && <div className={styles.badge}>{artwork.tag}</div>}
          {artwork.cultureTag && (
            <div className={styles.culture}>
              <span className={styles.cultureIcon} aria-hidden="true" />
              {artwork.cultureTag}
            </div>
          )}
        </div>
        <div className={styles.spotlight} aria-hidden="true" />
      </button>

      <div className={styles.body}>
        <div className={styles.top}>
          <h3 className={styles.title}>{artwork.title}</h3>
          <div className={styles.price}>{artwork.price}</div>
        </div>
        <p className={styles.desc}>{artwork.description}</p>
        <div className={styles.actions}>
          <motion.button
            className={styles.cta}
            type="button"
            onClick={() => onCta?.(artwork)}
            whileTap={{ scale: 0.98 }}
          >
            {ctaLabel}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

