import Image from "next/image";
import { FadeUp } from "@/components/FadeUp";
import styles from "./Services.module.css";

type Service = {
  title: string;
  description: string;
  image: string;
};

const services: Service[] = [
  {
    title: "Implantes dentários",
    description:
      "Reposição de dentes com planejamento preciso, estética natural e foco em função mastigatória.",
    image: "/images/implante.jpg",
  },
  {
    title: "Clareamento dental",
    description:
      "Protocolos seguros para iluminar o sorriso preservando conforto e saúde dos dentes.",
    image: "/images/clareamento.jpg",
  },
  {
    title: "Ortodontia",
    description:
      "Alinhamento dental com acompanhamento próximo para melhorar estética, mordida e equilíbrio.",
    image: "/images/ortodontia.jpg",
  },
  {
    title: "Lentes e estética",
    description:
      "Transformações sutis e personalizadas para harmonizar cor, formato e proporção do sorriso.",
    image: "/images/lentes.jpg",
  },
  {
    title: "Prevenção e limpeza",
    description:
      "Consultas de rotina, profilaxia e orientação para manter a saúde bucal em dia.",
    image: "/images/prevencao.jpg",
  },
  {
    title: "Urgências odontológicas",
    description:
      "Atendimento direcionado para dor, fraturas, inflamações e situações que exigem cuidado rápido.",
    image: "/images/urgencias.jpg",
  },
];

export function Services() {
  return (
    <section
      className={styles.section}
      id="tratamentos"
      aria-labelledby="services-title"
    >
      <div className={styles.inner}>
        <FadeUp
          className={`${styles.header} ${styles.reveal}`}
          visibleClassName={styles.isVisible}
        >
          <p className={styles.eyebrow}>Tratamentos</p>
          <h2 id="services-title">
            Serviços para cuidar do seu sorriso em cada detalhe.
          </h2>
          <p>
            Um portfólio completo para estética, prevenção, reabilitação e saúde
            bucal com atendimento personalizado.
          </p>
        </FadeUp>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <FadeUp
              className={`${styles.card} ${styles.reveal}`}
              visibleClassName={styles.isVisible}
              delay={index * 80}
              key={service.title}
            >
              <Image
                className={styles.cardImage}
                src={service.image}
                alt={service.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 680px) 50vw, 100vw"
              />
              <div className={styles.cardShade} aria-hidden="true" />
              <div className={styles.cardContent}>
                <span className={styles.cardLabel}>Tratamento</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
