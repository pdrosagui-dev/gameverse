import styles from "./GameCard.module.css";
import images from "../../assets/images/images";
import { useNavigate } from "react-router-dom";
import FavoriteButton from "../FavoriteButton/FavoriteButton";

function GameCard({
    game,
    favorites,
    setFavorites,
}) {
    const navigate = useNavigate();

    return (
        <div className={styles.card}>
            <img
                src={images[game.image]}
                alt={game.name}
            />

            <h2>{game.name}</h2>

            <p>{game.genre}</p>

            <span>{game.year}</span>

            <FavoriteButton
                game={game}
                favorites={favorites}
                setFavorites={setFavorites}
            />

            <button
                className={styles.button}
                onClick={() => navigate(`/game/${game.id}`)}
            >
                Ver detalhes
            </button>
        </div>
    );
}

export default GameCard;