import React from 'react'
import { useState } from 'react';
import './navandsidebar.css'
import NavButton from './NavButton';
import { AnimatePresence, motion } from 'motion/react';


let buttons = ["Home", "Settings", "Update Preferences", "Manage Account"];



const Sidebar = () => {
  const [open, setOpen] = useState(false)


  return (
    <>




      <div className='flex flex-col space-x-2 fixed'>
        <button className="dropdown" onClick={() => setOpen(!open)}>
          <a href='#' className='three-lines'>
            <div className={`h-1 bg-white transition-all ${open ? 'w-1/2' : 'w-1/2'}`}></div>
            <div className={`h-1 bg-white transition-all ${open ? 'w-1/2' : 'w-1/4'}`}></div>
            <div className={`h-1 bg-white transition-all ${open ? 'w-1/2' : 'w-1/4'}`}></div>
          </a>
        </button>



        <AnimatePresence>
          {open && (<motion.div initial={{ y: -100 }} animate={{ y: 0 }} exit={{ y: -50 }} transition={{ duration: 0.4 }}>
            <div className="flex flex-col gap-5 " style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', height: 'calc(100vh - 60px)' }}>
              {buttons.map((button, index) => (
                <NavButton key={index} name={button} className="sidebar-button" />
              ))}
            </div>
          </motion.div>)}
        </AnimatePresence>


      </div>
    </>
  )
}

export default Sidebar



// {open && (

// )}
