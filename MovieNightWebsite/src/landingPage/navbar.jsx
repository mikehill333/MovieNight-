import React from 'react'
import NavButton from './NavButton';
import './navbar.css'

const Navbar = () => {
  let buttons= ["Home", "FAQ", "Login","Signup"];
  return (
    <div className= "Navbar">
        {buttons.map((button, index) =>  ( <NavButton key = {index} name={button}/>

))}

    </div>
  )
}

export default Navbar