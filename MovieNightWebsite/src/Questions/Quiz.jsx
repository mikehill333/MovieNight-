import React from 'react'
import Sidebar from '../Nav and Side bars/Sidebar'
import Questions from './Questions'


const Quiz = () => {

  
  return (
    <div className='overflow-auto'>
    <Sidebar className="left-0 top-0"/>
    <h1>Questions</h1>
    <div className='h-screen flex items-center justify-center'>
        <Questions/>
    </div>
        

       </div>
  )
}

export default Quiz