
import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import "./VisualGallery.css";

const lifestyleImages = import.meta.glob(
  "../assets/lifestyle/*.{jpg,jpeg,png}",
  { eager: true, query: "?url", import: "default" }
);

const productImages = import.meta.glob(
  "../assets/products/*.{jpg,jpeg,png}",
  { eager: true, query: "?url", import: "default" }
);

const getTitle = (src) => {
  const filename = src.split("/").pop().replace(/\.[^/.]+$/, "");

  return decodeURIComponent(filename)
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const ease = [0.22, 1, 0.36, 1];

export default function CloserLook() {
  const viewportRef = useRef(null);

  const images = useMemo(
    () =>
      [
        ...Object.entries(productImages),
        ...Object.entries(lifestyleImages),
      ].map(([path, src]) => ({
        src,
        title: getTitle(path),
      })),
    []
  );

  const [current, setCurrent] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateCarousel = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const cards = viewport.querySelectorAll(".cl-gallery-card");
    if (!cards.length) return;

    const card = cards[0];
    const track = viewport.querySelector(".cl-gallery-track");
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const step = card.offsetWidth + gap;

    const index = Math.round(viewport.scrollLeft / step);

    setCurrent(Math.min(index, images.length - 1));
    setCanPrev(viewport.scrollLeft > 2);
    setCanNext(
      viewport.scrollLeft + viewport.clientWidth <
      viewport.scrollWidth - 2
    );
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    updateCarousel();

    viewport.addEventListener("scroll", updateCarousel, {
      passive: true,
    });

    window.addEventListener("resize", updateCarousel);

    return () => {
      viewport.removeEventListener("scroll", updateCarousel);
      window.removeEventListener("resize", updateCarousel);
    };
  }, [images.length]);

  const move = (direction) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const card = viewport.querySelector(".cl-gallery-card");
    const track = viewport.querySelector(".cl-gallery-track");

    if (!card || !track) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 0;

    viewport.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  if (!images.length) {
    return (
      <section className="cl-gallery-section">
        <p>No gallery images found. Check your image folders.</p>
      </section>
    );
  }

  return (
    <section className="cl-gallery-section">
      <div className="cl-gallery-container">

        {/* SECTION HEADING */}
        <motion.div
          className="cl-gallery-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="cl-gallery-eyebrow">
            OUR GALLERY
          </span>

          <h2 className="cl-gallery-title">
            A Closer Look at Everyday Care
          </h2>

          <p className="cl-gallery-description">
            Discover the little things that make every day better.
          </p>
        </motion.div>

        {/* GALLERY CAROUSEL */}
        <div className="cl-gallery-carousel">

          <div
            className="cl-gallery-viewport"
            ref={viewportRef}
          >
            <div className="cl-gallery-track">

              {images.map((image, index) => (
                <motion.article
                  className="cl-gallery-card"
                  key={image.src}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: Math.min(index % 4, 3) * 0.1,
                    ease,
                  }}
                  whileHover={{ y: -7 }}
                >
                  {/* IMAGE */}
                  <div className="cl-gallery-image-area">
                    <motion.img
                      className="cl-gallery-image"
                      src={image.src}
                      alt={image.title || `Gallery image ${index + 1}`}
                      loading="lazy"
                      whileHover={{ scale: 1.055 }}
                      transition={{ duration: 0.65, ease }}
                    />

                    <span className="cl-gallery-image-tag">
                      JAI PHARMACEUTICALS
                    </span>
                  </div>

                  {/* CARD FOOTER */}
                  <div className="cl-gallery-card-footer">
                    <span className="cl-gallery-image-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className="cl-gallery-image-title"
                      title={image.title}
                    >
                      {image.title}
                    </span>

                    <span className="cl-gallery-card-arrow">
                      ↗
                    </span>
                  </div>
                </motion.article>
              ))}

            </div>
          </div>

          {/* FLOATING NAVIGATION */}
          <button
            className="cl-gallery-arrow cl-gallery-arrow-left"
            onClick={() => move(-1)}
            disabled={!canPrev}
            aria-label="Previous images"
          >
            ←
          </button>

          <button
            className="cl-gallery-arrow cl-gallery-arrow-right"
            onClick={() => move(1)}
            disabled={!canNext}
            aria-label="Next images"
          >
            →
          </button>

        </div>

        {/* PROGRESS */}
        <div className="cl-gallery-bottom">

          <div className="cl-gallery-progress">
            <motion.div
              className="cl-gallery-progress-fill"
              animate={{
                width: `${((current + 1) / images.length) * 100}%`,
              }}
              transition={{ duration: 0.45, ease }}
            />
          </div>

          <div className="cl-gallery-count">
            <span>{String(current + 1).padStart(2, "0")}</span>
            <span className="cl-gallery-count-divider">/</span>
            <span>{String(images.length).padStart(2, "0")}</span>
          </div>

        </div>

      </div>
    </section>
  );
}
