import React, { useMemo, useState } from "react";
import Page from "../../components/Motion/Page";
import GalleryGrid from "../../components/GalleryGrid/GalleryGrid";
import Modal from "../../components/Modal/Modal";
import styles from "./Gallery.module.css";
import { galleryImages } from "../../data/artworks";

export default function Gallery() {
  const images = useMemo(() => galleryImages, []);
  const [selected, setSelected] = useState(null);

  return (
    <Page
      title="Gallery"
      subtitle="A curated look at studio practice, textures, and premium finishes—crafted with Indian cultural aesthetics."
    >
      <div className={styles.wrap}>
        <GalleryGrid images={images} onSelect={setSelected} />
      </div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        labelledBy="gallery-title"
      >
        {selected && (
          <div className={styles.modalBody}>
            <h2 className={styles.modalTitle} id="gallery-title">
              {selected.alt}
            </h2>
            <img className={styles.modalImg} src={selected.src} alt={selected.alt} />
          </div>
        )}
      </Modal>
    </Page>
  );
}

