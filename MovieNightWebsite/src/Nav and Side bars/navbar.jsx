import React from 'react'
import NavButton from './NavButton';
import './navandsidebar.css'
import Sidebar from './Sidebar';

const Navbar = () => {
  let buttons= ["Home", "FAQ", "Login","Signup"];
  return (

    <>

    <div className= "flex justify-between w-full h-15 p-0.5 px-10 py-1 m-0 fixed top-0 left-0">
        {buttons.map((button, index) =>  ( <NavButton key = {index} name={button} style={"navbar-button"}/>
        

))}

    </div>
        </>
  )
}

export default Navbar