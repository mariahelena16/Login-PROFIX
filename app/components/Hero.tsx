import styles from "../styles/Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <div className={styles.loginBox}>
          <h1>Bem vindo de volta!</h1>

          <p>Entre com sua conta PROFIX e acesse a plataforma.</p>

          <div className={styles.inputGroup}>
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              placeholder="Digite sua senha"
            />
          </div>

          <button>Fazer login</button>

          <a href="/Criar">Não tem conta? Crie uma aqui</a>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.image}>
          <img src="/imgs.png" alt="Imagem ao lado do formulário" />
        </div>
      </div>
    </section>
  );
}