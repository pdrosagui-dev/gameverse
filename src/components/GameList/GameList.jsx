import GameCard from "../GameCard/GameCard";
import styles from "./GameList.module.css";

function GameList({
    games,
    favorites,
    setFavorites,
}) {
    if (games.length === 0) {
        return <h2>Nenhum jogo encontrado.</h2>;
    }

    return (
        <div className={styles.grid}>
            {games.map((game) => (
                <GameCard
                    key={game.id}
                    game={game}
                    favorites={favorites}
                    setFavorites={setFavorites}
                />
            ))}
        </div>
    );
}

export default GameList;