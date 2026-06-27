import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import Games from "./pages/Games/Games";
import Favorites from "./pages/Favorites/Favorites";
import About from "./pages/About/About";
import Details from "./pages/Details/Details";

function App() {
    const [favorites, setFavorites] = useState([]);

    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/games"
                    element={
                        <Games
                            favorites={favorites}
                            setFavorites={setFavorites}
                        />
                    }
                />

                <Route
                    path="/favorites"
                    element={
                        <Favorites
                            favorites={favorites}
                            setFavorites={setFavorites}
                        />
                    }
                />

                <Route path="/about" element={<About />} />

                <Route path="/game/:id" element={<Details />} />
            </Routes>

            <Footer />
        </>
    );
}

export default App;