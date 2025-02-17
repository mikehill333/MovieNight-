import React from 'react'
import Sidebar from '../Nav and Side bars/Sidebar'
import TinderCard from 'react-tinder-card'
import SwipeCard from './SwipeCard'
import { useRef, useState} from "react"




const myObj = 
 [{"name":"Goodfellas","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/7TF4p86ZafnxFuNqWdhpHXFO244.jpg", "poster_path":"https://www.themoviedb.org/t/p/w1280/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg" ,  "description":"The true story of Henry Hill, a half-Irish, half-Sicilian Brooklyn kid who is adopted by neighbourhood gangsters at an early age and climbs the ranks of a Mafia family under the guidance of Jimmy Conway", "release_date": "12/21/2005"},
  {"name":"Sonic the Hedgehog 3","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg", "poster_path":"https://www.themoviedb.org/t/p/w1280/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg" ,  "description":"Sonic, Knuckles, and Tails reunite against a powerful new adversary, Shadow, a mysterious villain with powers unlike anything they have faced before. With their abilities outmatched in every way, Team Sonic must seek out an unlikely alliance in hopes of stopping Shadow and protecting the planet.", "release_date": "13/11/1905"},
  {"name":"Sonic the Hedgehog 3","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg", "poster_path":"https://www.themoviedb.org/t/p/w1280/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg" ,  "description":"Sonic, Knuckles, and Tails reunite against a powerful new adversary, Shadow, a mysterious villain with powers unlike anything they have faced before. With their abilities outmatched in every way, Team Sonic must seek out an unlikely alliance in hopes of stopping Shadow and protecting the planet.", "release_date": "13/11/1905"}
];

const Swipe = () => {
  // const [forceRender, setForceRender] = useState(0); // This will force re-render
  const myRef= useRef(0); // Reference to store the current index without re-rendering

  const onSwipe = (direction) => {
    console.log(`You swiped ${direction}`);
    
    if (direction === "left") {
      myRef.current= myRef.current+1;
      console.log("New index (left swipe): "+ myRef.current);
    } 

    // Force re-render after swipe
    // setForceRender(prev => prev + 1);
  };

  return (
    <>
    {/* <img src={myObj[myRef.current].backdrop_path}></img> */}

    <Sidebar className="left-0 top-0"/>
    <SwipeCard onSwipe={onSwipe} name={myObj[myRef.current].name}    backdrop_path={myObj[myRef.current].backdrop_path}  poster_path={"relative h-[500px] w-[300px] shadow-lg rounded-lg bg-cover bg-center bg-[url(" +myObj[myRef.current].poster_path +")]"}   description={myObj[myRef.current].description} release_date=  {myObj[myRef.current].release_date}/>

    
    

    </>
  )
}

export default Swipe

//bg-[url(https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/7TF4p86ZafnxFuNqWdhpHXFO244.jpg)]
//        <button style={{ backgroundColor:  '#c3c4d3' }} onClick={()    => goBack()}>Undo swipe!</button>

//"w-screen h-screen absolute inset-0 bg-cover bg-center blur-lg bg-[url("+myObj[myRef.current].backdrop_path+")]"}