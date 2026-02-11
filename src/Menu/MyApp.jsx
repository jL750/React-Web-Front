import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./Menu.jsx";
import Home from "./Home.jsx";
import Login from "./Login.jsx";
import Inscription from "./Inscription.jsx";
import Footer from "../Menu/Footer.jsx";

function MyApp() {
  return (
    <BrowserRouter>
      <Menu />
      <main style={{ minHeight: "80vh", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/Inscription" element={<Inscription />} />
        </Routes>
        <div>
          <Footer />
        </div>
      </main>
    </BrowserRouter>

  );
}

export default MyApp;
