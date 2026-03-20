import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.col}>
          <div className={styles.brand}>Chirtalekhanam</div>
          <p className={styles.desc}>
            A premium studio-school dedicated to India’s heritage art forms—taught
            with contemporary craft, care, and a collector’s eye.
          </p>
          <div className={styles.meta}>
            <span>© {new Date().getFullYear()} Chirtalekhanam</span>
            <span className={styles.dot} aria-hidden="true">
              •
            </span>
            <span>Made in India</span>
          </div>
        </div>

        <div className={styles.col}>
          <div className={styles.head}>Explore</div>
          <div className={styles.links}>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/art">Art Display</NavLink>
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
        </div>

        <div className={styles.col}>
          <div className={styles.head}>Studio</div>
          <div className={styles.kv}>
            <div className={styles.k}>
              Address
            </div>
            <div className={styles.v}>
              Heritage Lane, Kala District, India
            </div>
            <div className={styles.k}>Email</div>
            <div className={styles.v}>hello@chirtalekhanam.in</div>
            <div className={styles.k}>Phone</div>
            <div className={styles.v}>+91 99999 99999</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

