import styles from "../styles/Hero.module.css";
import ComoFunciona from "../components/ComoFunciona";
import Beneficios from "../components/Beneficios";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <>
            <section className={styles.hero}>
                <div className={styles.left}>
                    <div className={styles.loginBox}>
                        <h1>Crie sua conta</h1>

                        <p>Crie sua conta e encontre os melhores profissionais para sua necessidade.</p>

                        <label htmlFor="name">Nome</label>
                        <input type="name" placeholder="Digite seu nome" />

                        <label htmlFor="email">E-mail</label>
                        <input type="email" placeholder="Digite seu e-mail" />

                        <label htmlFor="password">Senha</label>
                        <input type="password" placeholder="Crie uma senha forte" />

                        <button>Cadastrar-se</button>
                        <a href="/cadastrotrab">Ou faça parte da nossa equipe</a>
                    </div>
                </div>

                <div className={styles.right}>
                    <div className={styles.image}>
                        <img src="/imgs.png" alt="Imagem ao lado do formulário" />
                    </div>
                </div>
            </section>

            <ComoFunciona />
            <Beneficios />
            <Footer />
        </>
    );
}
