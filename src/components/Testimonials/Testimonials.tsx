import { FadeUp } from "@/components/FadeUp";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    name: "Mariana Alves",
    treatment: "Clareamento dental",
    quote:
      "Fui atendida com calma, explicaram cada etapa e o resultado ficou muito natural. A experiência foi muito acima do que eu esperava.",
  },
  {
    name: "Renato Lima",
    treatment: "Implante dentário",
    quote:
      "Tinha receio do procedimento, mas o planejamento foi claro e me senti seguro desde a avaliação até o retorno final.",
  },
  {
    name: "Camila Rocha",
    treatment: "Ortodontia",
    quote:
      "O acompanhamento é próximo, organizado e muito cuidadoso. Percebi evolução no sorriso sem aquela sensação de atendimento corrido.",
  },
];

export function Testimonials() {
  return (
    <section
      className={styles.section}
      id="depoimentos"
      aria-labelledby="testimonials-title"
    >
      <div className={styles.inner}>
        <FadeUp
          className={`${styles.header} ${styles.reveal}`}
          visibleClassName={styles.isVisible}
        >
          <p className={styles.eyebrow}>Depoimentos</p>
          <h2 id="testimonials-title">Pacientes que voltaram a sorrir com confiança.</h2>
        </FadeUp>

        <div className={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <FadeUp
              className={`${styles.card} ${styles.reveal}`}
              visibleClassName={styles.isVisible}
              delay={index * 100}
              key={testimonial.name}
            >
              <div className={styles.stars} aria-label="Avaliação 5 de 5">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <blockquote>“{testimonial.quote}”</blockquote>
              <div className={styles.author}>
                <span>{testimonial.name}</span>
                <small>{testimonial.treatment}</small>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
