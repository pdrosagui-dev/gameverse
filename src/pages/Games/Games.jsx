import { useState } from "react";

import styles from "./Games.module.css";

import games from "../../data/games";

import SearchBar from "../../components/SearchBar/SearchBar";
import GameList from "../../components/GameList/GameList";

function Games({ favorites, setFavorites }) {
    const [search, setSearch] = useState("");

    const filteredGames = games.filter((game) =>
        game.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className={styles.container}>
            <h1>Biblioteca de Jogos</h1>

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <GameList
                games={filteredGames}
                favorites={favorites}
                setFavorites={setFavorites}
            />
        </div>
    );
}

export default Games;