import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

import Home from "../pages/Home";
import ControleFinanceiro from "../pages/ControleFinanceiro";
import Sobre from "../pages/Sobre";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/controle" element={<ControleFinanceiro />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
