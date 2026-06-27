import { useParams, useNavigate } from "react-router-dom";
import games from "../../data/games";
import images from "../../assets/images/images";
import styles from "./Details.module.css";

function Details() {

    const { id } = useParams();

    const navigate = useNavigate();

    const game = games.find((g) => g.id === Number(id));

    if (!game) {

        return <h2>Jogo não encontrado.</h2>;

    }

    return (

        <div className={styles.container}>

            <img
                src={images[game.image]}
                alt={game.name}
            />

            <div className={styles.info}>

                <h1>{game.name}</h1>

                <p><strong>Gênero:</strong> {game.genre}</p>

                <p><strong>Ano:</strong> {game.year}</p>

                <p><strong>Desenvolvedora:</strong> {game.developer}</p>

                <p><strong>Nota:</strong> ⭐ {game.rating}</p>

                <p>{game.description}</p>

                <button
                    className={styles.button}
                    onClick={() => navigate(-1)}
                >
                    ← Voltar
                </button>

            </div>

        </div>

    );

}

export default Details;