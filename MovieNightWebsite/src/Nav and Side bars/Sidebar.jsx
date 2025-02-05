import React from 'react'
import { useState } from 'react';
import './navandsidebar.css'
import NavButton from './NavButton';


let buttons= ["Home", "Settings" ,"Update Preferences", "Manage Account"];

const Sidebar = () => {
  const [open, setOpen]= useState(false)

  return (
    <>
    <button onClick={()=> setOpen(!open)}></button>
    <div className= "Sidebar">

        {buttons.map((button, index) =>  ( <NavButton key = {index} name={button} className={"sidebar-button"} />

))}

    </div>
    </>
  )
}

export default Sidebar


