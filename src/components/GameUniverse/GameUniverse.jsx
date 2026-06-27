import { useNavigate } from "react-router-dom";
import games from "../../data/games";
import images from "../../assets/images/images";
import styles from "./GameUniverse.module.css";

function GameUniverse() {

    const navigate = useNavigate();

    const featuredGames = games.slice(0, 6);

    return (

        <section className={styles.universe}>

            <div className={styles.center}>

                <h2>GAMEVERSE</h2>

                <p>Explore o universo gamer</p>

            </div>

            {featuredGames.map((game, index) => (

                <img

                    key={game.id}

                    src={images[game.image]}

                    alt={game.name}

                    className={`${styles.game} ${styles["game" + index]}`}

                    onClick={() => navigate(`/game/${game.id}`)}

                />

            ))}

        </section>

    );

}

export default GameUniverse;