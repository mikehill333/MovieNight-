import { useState } from 'react'
import './App.css'
import FAQ from './FAQ/FAQ'
import Quiz from './Questions/Quiz'
import LandingPage from './LandingPage/LandingPage'
import Swipe from './Swipe/swipe'
import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter} from 'react-router-dom'

function App() {

  return (
    <Router>



      <Routes>
        <Route path="/" element= {<LandingPage/>}></Route>
        <Route path="/Home" element= {<LandingPage/>}></Route>
        <Route path="/FAQ" element= {<FAQ/>}></Route>
        <Route path="/Quiz" element= {<Quiz/>}></Route>
        <Route path="/Swipe" element= {<Swipe/>}></Route>

      </Routes>
      
    </Router>
  )
}

export default App
