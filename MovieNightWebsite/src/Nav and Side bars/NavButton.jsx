import React from 'react'

const NavButton = ({name,className}) => {
  return (
    <>
    <button className={`navbutton ${className}`}> {name} </button>
    </>
  )
}

export default NavButton