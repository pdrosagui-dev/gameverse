import styles from "./About.module.css";

function About() {
    return (
        <div className={styles.container}>
            <h1>Sobre o GameVerse</h1>

            <p>
                O <strong>GameVerse</strong> é uma aplicação desenvolvida em React
                como projeto final da disciplina <strong>Linguagem de Programação para Internet</strong>,
                do curso da Grande Área de Computação da UNIUBE.
            </p>

            <h2>Tecnologias Utilizadas</h2>

            <ul>
                <li>React</li>
                <li>JavaScript</li>
                <li>Vite</li>
                <li>React Router DOM</li>
                <li>CSS Modules</li>
            </ul>

            <h2>Principais Funcionalidades</h2>

            <ul>
                <li>Pesquisa de jogos</li>
                <li>Catálogo dinâmico utilizando dados mockados</li>
                <li>Sistema de favoritos</li>
                <li>Página de detalhes dos jogos</li>
                <li>Navegação SPA</li>
                <li>Componente criativo GameUniverse</li>
            </ul>

            <p className={styles.footer}>
                Desenvolvido para fins acadêmicos • 2026
            </p>
        </div>
    );
}

export default About;