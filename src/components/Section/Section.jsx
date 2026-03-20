import React from "react";
import styles from "./Section.module.css";

export default function Section({ title, eyebrow, description, actions, children }) {
  return (
    <section className={styles.section}>
      {(title || description || eyebrow || actions) && (
        <header className={styles.header}>
          <div className={styles.left}>
            {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
            {title && <h2 className={styles.title}>{title}</h2>}
            {description && <p className={styles.desc}>{description}</p>}
          </div>
          {actions && <div className={styles.actions}>{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}

