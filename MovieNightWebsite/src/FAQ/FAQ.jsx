import React from 'react'
import Sidebar from '../Nav and Side bars/Sidebar'
import Infobox from './infobox'


let qaData = [
  ["What is this website about?", "This website provides information and resources on various topics."],
  ["How do I contact support?", "You can reach out via the 'Contact Us' page or email us at support@example.com."],
  ["Is there a mobile version?", "Yes! This website is fully responsive and works on mobile devices."]];

  
const FAQ = () => {


  return (
    <>
    <Sidebar className="left-0 top-0"/>
    <h1>FAQ</h1>
    <div className='h-screen flex items-center justify-center'>
        <Infobox data= {qaData}/>
    </div>
        

       </>

  )
}

export default FAQ