import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import LoanProducts from "./pages/LoanProducts";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<LoanProducts />} />
        <Route path="/login" element={<Login onLogin={() => {}} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
