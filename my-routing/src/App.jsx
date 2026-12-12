import React from 'react'
import {Routes, Route} from "react-router-dom";
import Navbar from './Navbar'
import Home from './Home';
import About from './About';
import Contact from './Contact';

export default   function App() {
  return (
    <div>
      <h1>Kodenst</h1>
      <Navbar />
      <Routes>
        <Route path='/home' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/Contact' element={<Contact />}></Route>  
      </Routes>
    </div>
  )
}
