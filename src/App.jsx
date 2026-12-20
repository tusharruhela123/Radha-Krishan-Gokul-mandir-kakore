import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Aarti from './Components/Aarti'
import Location from "./Components/Location";
import Events from './Components/Events';
import About from './Components/About';
import Darshan from './Components/Darshan';
import DarshanRules from './Components/DarshanRules';
import Gallery from './Components/Gallery';
import Donation from './Components/Donation';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import Prasad from './Components/Prasad'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Hero/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/darshan' element={<Darshan/>}/>
        <Route path='/events' element={<Events/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/donation' element={<Donation/>}/>
        <Route path='/darshanRules' element={<DarshanRules/>}/>
        <Route path='/contact' element={<Contact/>}/>
         <Route path='/prashad' element={<Prasad/>}/>
         <Route path='/aarti' element={<Aarti/>}/>
         <Route path='/location' element={ <Location/>}/>


      </Routes>
      
      
     
      
      
      
      
      
      
      
      <Footer/>
    </div>
  )
}

export default App