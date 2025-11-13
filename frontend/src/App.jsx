import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./page/Login";
import Details from "./page/Details";
import Products from "./page/Products";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/details" element={<Details />} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
};

export default App;
