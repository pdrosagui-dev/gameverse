import styles from "./SearchBar.module.css";

function SearchBar({ search, setSearch }) {
    return (
        <div className={styles.searchContainer}>
            <input
                type="text"
                placeholder="Pesquisar jogo..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;