import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import styles from "./Navbar.module.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/art", label: "Art Display" },
  { to: "/shop", label: "Shop" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const activeIndex = useMemo(
    () => links.findIndex((l) => l.to === location.pathname),
    [location.pathname]
  );

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand} aria-label="Chirtalekhanam">
          <div className={styles.mark} aria-hidden="true">
            <span />
          </div>
          <div className={styles.brandText}>
            <span className={styles.name}>Chirtalekhanam</span>
            <span className={styles.tag}>Traditional Art School</span>
          </div>
        </NavLink>

        <button
          className={styles.burger}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={styles.navDesktop} aria-label="Primary">
          <div className={styles.linkRow}>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ""}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {activeIndex >= 0 && (
              <motion.div
                className={styles.activePill}
                layout
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
                style={{ left: `calc(${activeIndex} * var(--nav-item))` }}
              />
            )}
          </div>
        </nav>
      </div>

      <motion.nav
        className={`${styles.navMobile} ${open ? styles.open : ""}`}
        aria-label="Mobile navigation"
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: { height: "auto", opacity: 1 },
          closed: { height: 0, opacity: 0 },
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div className={styles.mobileInner}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `${styles.mobileLink} ${isActive ? styles.mobileActive : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </motion.nav>
    </header>
  );
}

