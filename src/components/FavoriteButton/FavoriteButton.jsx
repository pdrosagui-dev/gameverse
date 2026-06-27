import styles from "./FavoriteButton.module.css";

function FavoriteButton({
    game,
    favorites,
    setFavorites,
}) {
    const isFavorite = favorites.some(
        (item) => item.id === game.id
    );

    function toggleFavorite() {
        if (isFavorite) {
            setFavorites(
                favorites.filter(
                    (item) => item.id !== game.id
                )
            );
        } else {
            setFavorites([
                ...favorites,
                game,
            ]);
        }
    }

    return (
        <button
            className={styles.favorite}
            onClick={toggleFavorite}
        >
            {isFavorite
                ? "❤️ Favoritado"
                : "🤍 Favoritar"}
        </button>
    );
}

export default FavoriteButton;