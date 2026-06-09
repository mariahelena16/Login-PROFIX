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
                        <h1>Trabalhe conosco</h1>

                        <p>Cadastre-se como profissional e começe a receber
                            pedidos.</p>

                        <label htmlFor="name">Nome</label>
                        <input type="name" placeholder="Digite seu nome" />

                        <label htmlFor="email">E-mail</label>
                        <input type="email" placeholder="Digite seu e-mail" />

                        <label htmlFor="password">Senha</label>
                        <input type="password" placeholder="Crie uma senha forte" />

                        <label htmlFor="cargo">Cargo</label>
                        <input type="cargo" placeholder="Digite seu cargo" />

                        <button>Cadastrar-se</button>
                    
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
