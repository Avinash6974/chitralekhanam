import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Page from "../../components/Motion/Page";
import Section from "../../components/Section/Section";
import ArtworkCard from "../../components/ArtworkCard/ArtworkCard";
import Modal from "../../components/Modal/Modal";
import ui from "../../styles/ui.module.css";
import styles from "./ArtDisplay.module.css";
import { artworks } from "../../data/artworks";
import { openWhatsApp } from "../../utils/whatsapp";

export default function ArtDisplay() {
  const items = useMemo(() => artworks, []);
  const [selected, setSelected] = useState(null);

  return (
    <Page
      title="Art Display"
      subtitle="Browse premium artworks—each piece includes a title, description, and price, with one-tap WhatsApp enquiry."
    >
      <Section
        eyebrow="Studio Collection"
        title="Heritage art, finished to premium standards"
        description="Click an artwork to preview it. Enquire instantly via WhatsApp with a pre-filled message."
      >
        <motion.div
          className={ui.gridCards}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        >
          {items.map((a) => (
            <motion.div
              key={a.id}
              variants={{
                hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
                show: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ArtworkCard
                artwork={a}
                ctaLabel="Enquire on WhatsApp"
                onCta={(art) =>
                  openWhatsApp(`Namaste, I am interested in your artwork: ${art.title}.`)
                }
                onImageClick={setSelected}
              />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Modal open={!!selected} onClose={() => setSelected(null)} labelledBy="art-title">
        {selected && (
          <div className={styles.modal}>
            <div className={styles.modalGrid}>
              <img className={styles.bigImg} src={selected.image} alt={selected.title} />
              <div className={styles.modalInfo}>
                <h2 className={styles.modalTitle} id="art-title">
                  {selected.title}
                </h2>
                <div className={styles.modalPrice}>{selected.price}</div>
                <p className={styles.modalDesc}>{selected.description}</p>
                <button
                  className={`${ui.btn} ${ui.btnPrimary}`}
                  type="button"
                  onClick={() => openWhatsApp(`Hello, I am interested in ${selected.title}.`)}
                >
                  Enquire on WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Page>
  );
}

