import styles from "./Footer.module.css";

function Footer() {
    return (
        <footer className={styles.footer}>
            <p>GameVerse © 2026</p>
            <p>Projeto desenvolvido com React + Vite</p>
        </footer>
    );
}

export default Footer;