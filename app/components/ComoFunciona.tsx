import styles from "../styles/ComoFunciona.module.css";

export default function ComoFunciona() {
  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <h2>Como funciona?</h2>

        <p>
          Nossa plataforma conecta clientes e profissionais de
          maneira simples e prática. Após realizar o cadastro,
          o usuário pode escolher a categoria desejada,
          selecionar um serviço e preencher algumas
          informações sobre o que precisa.
        </p>

        <p>
          Depois do envio da solicitação, profissionais
          poderão visualizar o pedido e enviar
          orçamentos para realizar o serviço.
        </p>
      </div>
    </section>
  );
}