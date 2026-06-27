import GameList from "../../components/GameList/GameList";
import styles from "./Favorites.module.css";

function Favorites({
    favorites,
    setFavorites,
}) {
    return (
        <div className={styles.container}>
            <h1>Meus Favoritos</h1>

            <GameList
                games={favorites}
                favorites={favorites}
                setFavorites={setFavorites}
            />
        </div>
    );
}

export default Favorites;