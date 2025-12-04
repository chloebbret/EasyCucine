import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Home from './Home';
import Recettes from './Recettes';
import Contact from './Contact';
import Favoris from './Favoris';

import { BrowserRouter, Routes, Route } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/recettes" element={<Recettes />} />
      <Route path="/favoris" element={<Favoris />} />
    </Routes>
  </BrowserRouter>
);
