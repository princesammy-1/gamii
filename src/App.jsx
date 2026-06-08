import { useState, useEffect } from "react";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import GameGrid from "./components/GameGrid";
import CommunitySection from "./components/CommunitySection";
import NewsSection from "./components/NewsSection";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("gamii-theme") || "dark";
  });

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("gamii-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <AuthProvider>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <HeroSection />
      <GameGrid />
      <CommunitySection />
      <NewsSection />
      <Footer />
    </AuthProvider>
  );
}

export default App;
