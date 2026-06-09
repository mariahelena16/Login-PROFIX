import styles from "../styles/Beneficios.module.css";

const beneficios = [
  "Mais praticidade",
  "Maior segurança",
  "Altas avaliações",
  "Profissionais qualificados",
];

export default function Beneficios() {
  return (
    <section className={styles.section}>
      <div className={styles.box}>
        <h2>Benefícios de nossos serviços</h2>

        <div className={styles.cards}>
          {beneficios.map((item) => (
            <div
              key={item}
              className={styles.item}
            >
              <div className={styles.check}>✓</div>

              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}