import { NavLink } from "react-router-dom";
import { FaGamepad } from "react-icons/fa";

import styles from "./Navbar.module.css";

function Navbar() {

    return (

        <nav className={styles.navbar}>

            <div className={styles.logo}>

                <FaGamepad />

                <h2>GameVerse</h2>

            </div>

            <div className={styles.links}>

                <NavLink to="/">Home</NavLink>

                <NavLink to="/games">Jogos</NavLink>

                <NavLink to="/favorites">Favoritos</NavLink>

                <NavLink to="/about">Sobre</NavLink>

            </div>

        </nav>

    );

}

export default Navbar;