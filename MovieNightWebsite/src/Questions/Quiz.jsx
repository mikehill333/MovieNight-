import React from 'react'
import Sidebar from '../Nav and Side bars/Sidebar'
import Questions from './Questions'


const Quiz = () => {

  
  return (
    <>
    <Sidebar className="left-0 top-0"/>
    <h1>Questions</h1>
    <div className='h-screen max-h-90vh flex items-center justify-center'>
        <Questions/>
    </div>
        

       </>
  )
}

export default Quiz