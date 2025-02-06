import { useState } from 'react'
import './App.css'
import FAQ from './FAQ/FAQ'
import LandingPage from './LandingPage/LandingPage'
import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter} from 'react-router-dom'

function App() {

  return (
    <Router>



      <Routes>
        <Route path="/" element= {<LandingPage/>}></Route>
        <Route path="/Home" element= {<LandingPage/>}></Route>
        <Route path="/FAQ" element= {<FAQ/>}></Route>

      </Routes>
      
    </Router>
  )
}

export default App
