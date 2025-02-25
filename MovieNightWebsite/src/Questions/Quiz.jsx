import React from 'react'
import Sidebar from '../Nav and Side bars/Sidebar'
import Questions from './Questions'
import { useState, useEffect } from "react";
import axios from "axios";


const Quiz = () => {
  const [sessionId, setSessionId] = useState(null);

  //function for getting session ID
  const getSessionId = async () => {
    try {
        const response = await axios.post("http://127.0.0.1:5000/api/get-session");
        setSessionId(response.data.session_id);
        console.log("Generated Session ID:", response.data.session_id);
    } catch (error) {
        console.error("Error getting session ID:", error);
    }
  };

  useEffect(() => {
    getSessionId();
  }, []);

  return (
    <>
    <Sidebar className="left-0 top-0"/>
    <h1>Questions</h1>
    <div className='h-screen flex items-center justify-center'>
        <Questions/>
    </div>
        

       </>
  )
}

export default Quiz