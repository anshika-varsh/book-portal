import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FavoriteBook from './component/pages/FavoriteBook';
import Allbooks from './component/pages/Allbookes';
import NavBar from './component/pages/NavBar';

export default function App() {
  return (
    <div>
      <BrowserRouter>
    <NavBar/>
    <Routes>
        <Route path="/" element={<Allbooks />} />
        <Route path="/favorites" element={<FavoriteBook />} />
        
    </Routes>
    </BrowserRouter>
    </div>
  )
}
