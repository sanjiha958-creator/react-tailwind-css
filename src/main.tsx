import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Player } from './player';
import './base.css';

const root = document.getElementById('player')!;

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/movie/:id" element={<Player />} />
        <Route path="/tv/:id/:season/:episode" element={<Player />} />
        <Route path="/" element={<div className="p-4">Select a movie or TV show</div>} />
      </Routes>
    </Router>
  </React.StrictMode>,
);