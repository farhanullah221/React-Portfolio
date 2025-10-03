import { Route, Routes } from "react-router-dom";
import "./App.css";

import Footer from "./Components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import ServicesSection from "./Components/ServicesSection";
import Service from "./pages/Service";
import Testmon from "./pages/Testmon";
import TestemonaillSection from "./Components/TestemonaillSection";
import Contact from "./pages/Contact";
import Hero from "./Components/Hero";
function App() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <div
        className="absolute -top-28 -left-28 w-[500px] h-[500px] bg-gradient-to-tr
       from-indigo-500/20 to-pink-500/20 rounded-full blur-[80px] -z-10"
      ></div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/Testmon" element={<Testmon />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </main>
  );
}

export default App;
