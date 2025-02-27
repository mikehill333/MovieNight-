import React from 'react'
import Navbar from '../Nav and Side bars/navbar'
import { Link } from 'react-router-dom';
import { useState, useEffect } from "react";
import axios from "axios";

const LandingPage = () => {
  return (
    <>
      <Navbar />

      <h1 className='mt-50 mb-15'>MovieNight?</h1>


      <Link
        to="/Quiz"
        className="
          text-white 
          hover:text-blue-300 
          bg-blue-500/10  /* More visible background */
          text-4xl 
          font-bold 
          px-12 
          py-6 
          mt-10 
          rounded-xl
        "
      >
        Find a movie...
      </Link>
    </>

  )
}

export default LandingPage