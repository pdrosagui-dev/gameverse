import { useNavigate } from "react-router-dom";

import styles from "./Hero.module.css";

function Hero({ title, subtitle }) {

    const navigate = useNavigate();

    return (

        <section className={styles.hero}>

            <h1>{title}</h1>

            <p>{subtitle}</p>

            <button
                onClick={() => navigate("/games")}
            >

                Explorar Jogos

            </button>

        </section>

    );

}

export default Hero;