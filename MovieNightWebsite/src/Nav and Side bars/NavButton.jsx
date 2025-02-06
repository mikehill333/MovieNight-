import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, BrowserRouter, Outlet} from 'react-router-dom'
const NavButton = ({name,className}) => {
  return (
    <>
    <Link to= {"/"+name} className={`navbutton ${className}`}> {name} </Link>
    <Outlet/>
    </>
  )
}

export default NavButton