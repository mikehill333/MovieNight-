import { useState } from 'react'
import './App.css'
import FAQ from './FAQ/FAQ'
import Quiz from './Questions/Quiz'
import LandingPage from './LandingPage/LandingPage'
import Swipe from './Swipe/swipe'
import Match from './Swipe/Match'
import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter} from 'react-router-dom'
import Settings from './Settings/Settings'
import { SessionProvider } from './SessionID/SessionContext'


function App() {

  return (
    <SessionProvider>

      <Router>

        <Routes>
          <Route path="/" element= {<LandingPage/>}></Route>
          <Route path="/Home" element= {<LandingPage/>}></Route>
          <Route path="/FAQ" element= {<FAQ/>}></Route>
          <Route path="/Quiz" element= {<Quiz/>}></Route>
          <Route path="/Swipe" element= {<Swipe/>}></Route>
          <Route path="/Match" element= {<Match/>}></Route>
          <Route path="/Settings" element= {<Settings/>}></Route>
          <Route path="/Update Preferences" element= {<Quiz/>}></Route>
        </Routes>
        
      </Router>
      
    </SessionProvider>
  )
}

export default App
