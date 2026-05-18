import styles from "./Footer.module.css";

const navigationLinks = [
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Agendar", href: "#agendar" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "WhatsApp", href: "https://wa.me/5511999999999" },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandColumn}>
          <a className={styles.logo} href="#" aria-label="Voltar ao topo">
            <span>D</span>
            <strong>Dental Prime</strong>
          </a>
          <p>
            Odontologia premium, humanizada e planejada para transformar cada
            visita em uma experiência tranquila.
          </p>
          <a className={styles.cta} href="#agendar">
            Agendar avaliação
          </a>
        </div>

        <nav className={styles.linkColumn} aria-label="Navegação do rodapé">
          <h2>Navegação</h2>
          {navigationLinks.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.linkColumn}>
          <h2>Contato</h2>
          <a href="tel:+5511999999999">(11) 99999-9999</a>
          <a href="mailto:contato@dentalprime.com.br">contato@dentalprime.com.br</a>
          <span>Av. Paulista, 1000 - São Paulo, SP</span>
        </div>

        <div className={styles.linkColumn}>
          <h2>Redes</h2>
          {socialLinks.map((link) => (
            <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className={styles.bottomBar}>
        <span>© 2026 Dental Prime. Todos os direitos reservados.</span>
        <span>Site fictício para apresentação.</span>
      </div>
    </footer>
  );
}
