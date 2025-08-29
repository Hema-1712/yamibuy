

import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
// React Router
import { HashRouter, Routes, Route } from "react-router-dom";

// Components
import About from './components/About';
import Contact from './components/Contact';
import Home from './components/Home';
import Login from './components/Login';
import Signin from './components/Signin';
import Blog from './components/Blog';
import Offer from './components/Offer';
import Track from './components/Track';
import Store from './components/Store';



function App() {
  const [count, setCount] = useState(0);

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
           <div style={{ backgroundColor: 'WHITE'}}>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Track" element={<Track />} />
        <Route path="/Offer" element={<Offer />} />
       
        <Route path="/Store" element={<Store />} />

        <Route path="/Signin" element={<Signin/>} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/About" element={<About />} />
      </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
