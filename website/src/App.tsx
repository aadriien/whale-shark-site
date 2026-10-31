import { Suspense, lazy, useEffect, useState } from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";

import GoatCounter from "components/GoatCounter";
import VisitTracker from "components/logbooks/VisitTracker";

import Navbar from "./components/Navbar";
import Logbook from "./components/HelperLogbook";

import { LightDarkTheme } from "types/pages";

const ResearchReef = lazy(() => import("./pages/ResearchReef"));
const CreativeCurrent = lazy(() => import("./pages/CreativeCurrent"));

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));

const GlobeViews = lazy(() => import("./pages/GlobeViews"));
const SharkTracker = lazy(() => import("./pages/SharkTracker"));
const GeoLabs = lazy(() => import("./pages/GeoLabs"));
const DataVisuals = lazy(() => import("./pages/DataVisuals"));
const Environment = lazy(() => import("./pages/Environment"));
const SharkVision = lazy(() => import("./pages/SharkVision"));

const BuildAShark = lazy(() => import("./pages/BuildAShark"));
const Animation = lazy(() => import("./pages/Animation"));
const Aquarium = lazy(() => import("./pages/Aquarium"));

function App() {
    const [isLogbookOpen, setIsLogbookOpen] = useState<boolean>(false);

    const [theme, setTheme] = useState<LightDarkTheme>(() => {
        // Check localStorage first for light / dark mode, then system preference
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    // Listen for system theme changes only if no saved preference
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        if (!savedTheme) {
            const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
            const handler = (e: MediaQueryListEvent) => setTheme(e.matches ? "dark" : "light");

            mediaQuery.addEventListener("change", handler);
            return () => mediaQuery.removeEventListener("change", handler);
        }
    }, []);

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <HashRouter>
                {/* Track per-page visits via GoatCounter */}
                <GoatCounter code="whaleshark" />
                <VisitTracker />

                {/* Navbar outside Routes so it's always shown on pages */}
                <Navbar
                    isLogbookOpen={isLogbookOpen}
                    setIsLogbookOpen={setIsLogbookOpen}
                    theme={theme}
                    setTheme={setTheme}
                />

                {/* Logbook overlay (conditionally rendered) */}
                {isLogbookOpen && <Logbook setIsLogbookOpen={setIsLogbookOpen} />}

                <Routes>
                    <Route path="/" element={<Navigate to="/home" />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/about" element={<About />} />

                    <Route path="/research" element={<ResearchReef />} />
                    <Route path="/creative" element={<CreativeCurrent />} />

                    {/* Research Reef */}
                    <Route path="/research/globeviews" element={<GlobeViews />} />
                    <Route path="/research/sharktracker" element={<SharkTracker />} />
                    <Route path="/research/geolabs" element={<GeoLabs />} />
                    <Route path="/research/datavisuals" element={<DataVisuals />} />
                    <Route path="/research/environment" element={<Environment />} />
                    <Route path="/research/sharkvision" element={<SharkVision />} />

                    {/* Creative Current */}
                    <Route path="/creative/buildashark" element={<BuildAShark />} />
                    <Route path="/creative/animation" element={<Animation />} />
                    <Route path="/creative/aquarium" element={<Aquarium />} />
                </Routes>
            </HashRouter>
        </Suspense>
    );
}

export default App;
