"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FadeUp } from "@/components/FadeUp";
import styles from "./Hero.module.css";

const heroImages = [
  {
    src: "/images/recepcao.jpg",
    alt: "Recepção de consultório odontológico",
  },
  {
    src: "/images/consultorio.jpg",
    alt: "Consultório odontológico moderno",
  },
  {
    src: "/images/tecnologia.jpg",
    alt: "Tecnologia digital para tratamentos odontológicos",
  },
  {
    src: "/images/sorriso.jpg",
    alt: "Sorriso saudável após cuidado odontológico",
  },
  {
    src: "/images/prevencao.jpg",
    alt: "Atendimento de prevenção odontológica",
  },
  {
    src: "/images/experiencia.jpg",
    alt: "Experiência premium em clínica odontológica",
  },
];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  function goToPrevious() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? heroImages.length - 1 : currentIndex - 1,
    );
  }

  function goToNext() {
    setActiveIndex((currentIndex) =>
      currentIndex === heroImages.length - 1 ? 0 : currentIndex + 1,
    );
  }

  useEffect(() => {
    const intervalId = window.setInterval(goToNext, 5200);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className={styles.page} aria-labelledby="hero-title">
      <div className={styles.background} aria-hidden="true">
        {heroImages.map((image, index) => (
          <Image
            className={`${styles.backgroundImage} ${
              index === activeIndex ? styles.activeImage : ""
            }`}
            key={image.src}
            src={image.src}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
          />
        ))}
      </div>

      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.heroGlow} aria-hidden="true" />

      <button
        className={`${styles.arrowButton} ${styles.previousButton}`}
        type="button"
        onClick={goToPrevious}
        aria-label="Imagem anterior"
        title="Imagem anterior"
      >
        ‹
      </button>

      <button
        className={`${styles.arrowButton} ${styles.nextButton}`}
        type="button"
        onClick={goToNext}
        aria-label="Próxima imagem"
        title="Próxima imagem"
      >
        ›
      </button>

      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <FadeUp
            as="p"
            className={`${styles.eyebrow} ${styles.reveal}`}
            visibleClassName={styles.isVisible}
          >
            Odontologia premium e humanizada
          </FadeUp>

          <FadeUp
            as="h1"
            id="hero-title"
            className={`${styles.title} ${styles.reveal}`}
            visibleClassName={styles.isVisible}
            delay={90}
          >
            Transforme seu sorriso com precisão e conforto.
          </FadeUp>

          <FadeUp
            as="p"
            className={`${styles.subtitle} ${styles.reveal}`}
            visibleClassName={styles.isVisible}
            delay={180}
          >
            Atendimento odontológico completo para quem busca estética, saúde e
            uma experiência tranquila desde a primeira consulta.
          </FadeUp>

          <FadeUp
            className={`${styles.actions} ${styles.reveal}`}
            visibleClassName={styles.isVisible}
            delay={270}
          >
            <a className={styles.primaryButton} href="#agendar">
              Agendar avaliação
            </a>
            <a className={styles.secondaryButton} href="#tratamentos">
              Ver tratamentos
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
