import Hero from "../../components/Hero/Hero";
import GameUniverse from "../../components/GameUniverse/GameUniverse";
import styles from "./Home.module.css";

function Home() {
    return (
        <div className={styles.home}>
            <Hero
                title="Bem-vindo ao GameVerse"
                subtitle="Descubra os melhores jogos da história, monte sua coleção e explore um universo gamer moderno."
            />

            <GameUniverse />

            <section className={styles.content}>
                <h2>Explore nossa biblioteca</h2>

                <p>
                    O GameVerse é um catálogo interativo desenvolvido em React
                    que reúne alguns dos jogos mais marcantes da história.
                    Pesquise títulos, visualize informações detalhadas,
                    favorite seus jogos preferidos e navegue por uma interface
                    moderna criada como Single Page Application (SPA).
                </p>

                <div className={styles.stats}>

                    <div className={styles.card}>
                        <h3>10</h3>
                        <p>Jogos cadastrados</p>
                    </div>

                    <div className={styles.card}>
                        <h3>6</h3>
                        <p>Gêneros</p>
                    </div>

                    <div className={styles.card}>
                        <h3>100%</h3>
                        <p>React + Vite</p>
                    </div>

                </div>

            </section>
        </div>
    );
}

export default Home;