import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Page from "../../components/Motion/Page";
import Section from "../../components/Section/Section";
import ArtworkCard from "../../components/ArtworkCard/ArtworkCard";
import Modal from "../../components/Modal/Modal";
import ui from "../../styles/ui.module.css";
import styles from "./Shop.module.css";
import { artworks } from "../../data/artworks";
import { openWhatsApp } from "../../utils/whatsapp";

export default function Shop() {
  const items = useMemo(() => artworks, []);
  const [selected, setSelected] = useState(null);

  return (
    <Page
      title="Shop"
      subtitle="Buy via WhatsApp with a premium concierge experience. Each item opens WhatsApp with a pre-filled message."
    >
      <Section
        eyebrow="Shop via WhatsApp"
        title="Curated artworks for collectors"
        description="Tap “Buy via WhatsApp” to message us with the artwork name included automatically."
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
                ctaLabel="Buy via WhatsApp"
                onCta={(art) =>
                  openWhatsApp(`Namaste, I am interested in your artwork: ${art.title}.`)
                }
                onImageClick={setSelected}
              />
            </motion.div>
          ))}
        </motion.div>
      </Section>

      <Modal open={!!selected} onClose={() => setSelected(null)} labelledBy="shop-title">
        {selected && (
          <div className={styles.modal}>
            <div className={styles.modalGrid}>
              <img className={styles.bigImg} src={selected.image} alt={selected.title} />
              <div className={styles.modalInfo}>
                <h2 className={styles.modalTitle} id="shop-title">
                  {selected.title}
                </h2>
                <div className={styles.modalPrice}>{selected.price}</div>
                <p className={styles.modalDesc}>{selected.description}</p>
                <button
                  className={`${ui.btn} ${ui.btnPrimary}`}
                  type="button"
                  onClick={() => openWhatsApp(`Hello, I am interested in ${selected.title}.`)}
                >
                  Buy via WhatsApp
                </button>
                <div className={styles.note}>
                  You’ll receive pricing confirmation, shipping options, and payment details on chat.
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Page>
  );
}

