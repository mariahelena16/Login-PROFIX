import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <img
          src="/logo.png"
          alt="Logo"
          className={styles.logo}
        />

        <div className={styles.info}>
          <p>profixsuporte@gmail.com</p>
          <p>(15) 99999-9999</p>
        </div>
      </div>

      <p className={styles.copy}>
        ©2026, Profix LTDA - Itapetininga/SP - Brasil
      </p>
    </footer>
  );
}