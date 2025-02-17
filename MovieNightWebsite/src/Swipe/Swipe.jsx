import React from 'react'
import Sidebar from '../Nav and Side bars/Sidebar'
import TinderCard from 'react-tinder-card'
import SwipeCard from './SwipeCard'
import { useRef, useState} from "react"




const myObj = 
 [{"name":"Goodfellas","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/7TF4p86ZafnxFuNqWdhpHXFO244.jpg", "poster_path":"https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg" ,  "description":"The true story of Henry Hill, a half-Irish, half-Sicilian Brooklyn kid who is adopted by neighbourhood gangsters at an early age and climbs the ranks of a Mafia family under the guidance of Jimmy Conway", "release_date": "21/12/2005"},
  {"name":"Lady Vengeance ","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/wufzbjsLm0tUvbFOgGL6zzrJQe.jpg", "poster_path":"https://media.themoviedb.org/t/p/w600_and_h900_bestv2/3Oy3iLMqD79us2iAUD6fKqWebYU.jpg" ,  "description":"Released after being wrongfully convicted and imprisoned for 13 years, a woman begins executing her elaborate plan of retribution", "release_date": "02/10/2006 "},
  {"name":"Sonic the Hedgehog 3","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg", "poster_path":"https://www.themoviedb.org/t/p/w1280/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg" ,  "description":"Sonic, Knuckles, and Tails reunite against a powerful new adversary, Shadow, a mysterious villain with powers unlike anything they have faced before. With their abilities outmatched in every way, Team Sonic must seek out an unlikely alliance in hopes of stopping Shadow and protecting the planet.", "release_date": "13/11/1905"}
 
];

const Swipe = () => {
  // const [forceRender, setForceRender] = useState(0); // This will force re-render
  // const myRef= useRef(1); // Reference to store the current index without re-rendering
  const [index, setIndex] = useState(0);

  
// const onSwipeButton =(direction) =>
// {
//     const updatedTasks = myObj.map((task) => {
//       if (task.id === taskId) {
//         return { ...task, isComplete: !task.isComplete };
//       } else {
//         return task;
//       }
//     });

//     setTasks(updatedTasks);
//   }

// }



  const onSwipe = (direction) => {
    console.log(`You swiped ${direction}`);
    
    if (direction === "left") {
      // myRef.current= myRef.current+1;
      // console.log("New index (left swipe): "+ myRef.current);
      setIndex((prevIndex) => {
        if (prevIndex + 1 < myObj.length) {
          console.log("Updated index:", prevIndex + 1);
          console.log(myObj.slice(index));
          return prevIndex + 1;
        } else {
          console.log("No more cards left to swipe.");
          return prevIndex; // Keep the index unchanged if at the last card
        }
      });
    } 
  

    // Force re-render after swipe
    // setForceRender(prev => prev + 1);
  };

  const goBack = () => {

    setIndex((prevIndex) => {
      if (prevIndex - 1 >= 0) {
        console.log("Updated index:", prevIndex + 1);
        console.log(myObj.slice(index));
        return prevIndex - 1;
      } else {
        console.log("No more cards left to unswipe.");
        return prevIndex; // Keep the index unchanged if at the last card
      }
    });
  };

  return (
    <>
    {/* <img src={myObj[myRef.current].backdrop_path}></img> */}

    <Sidebar className="left-0 top-0"/>
    {/* <SwipeCard onSwipe={onSwipe} name={myObj[myRef.current].name}    backdrop_path={myObj[myRef.current].backdrop_path}  poster_path={"relative h-[500px] w-[300px] shadow-lg rounded-lg bg-cover bg-center bg-[url(" +myObj[myRef.current].poster_path +")]"}   description={myObj[myRef.current].description} release_date=  {myObj[myRef.current].release_date}/> */}
{/*         style={{ backgroundImage: `url(${myObj[myRef.current].poster_path})` }} */}
    
    <div className="w-screen h-screen absolute inset-0 bg-cover bg-center blur-lg"  style={{ backgroundImage: `url(${myObj[index].backdrop_path})` }}>    </div>
        
        
        <div className="relative flex flex-col items-center justify-center z-10 mt-100">
        {/* <TinderCard 
          onSwipe={onSwipe}
          flickOnSwipe={true}
          preventSwipe={["up", "down"]}
        className= "relative h-[500px] w-[300px] shadow-lg rounded-lg bg-cover bg-center"
          onCardLeftScreen={(direction) => {
            console.log("hello");
        }}
        
        >
          <img src= {myObj[index].poster_path} />
        </TinderCard> */}
{/* 
{myObj.slice(index).map((movie, index) => (
              <TinderCard
                key={movie.name}
                onSwipe={(dir) => onSwipe(dir)}
                flickOnSwipe={true}
                preventSwipe={["up", "down"]}
                className="absolute h-[500px] w-[300px]  mb-100 shadow-lg rounded-lg bg-cover bg-center"
              >
                <img src={movie.poster_path} alt={movie.name} className="rounded-lg" style={{userSelect: 'none'}}/>
              </TinderCard>
              
            ))} */}
              <TinderCard
    key={myObj[index].name}
    onSwipe={(dir) => onSwipe(dir)}
    flickOnSwipe={true}
    preventSwipe={["up", "down"]}
    className="absolute h-[500px] w-[300px] shadow-lg rounded-lg bg-cover bg-center mb-150"
  >
    <img src={myObj[index].poster_path} alt={myObj[index].name} className="rounded-lg" style={{ userSelect: 'none' }} />
  </TinderCard>
  <div className='relative flex flex-col items-center justify-center z-10 mt-40'>
        <h2 className='text-6xl font-extrabold'>{myObj[index].name}</h2>
        <p className='mt-5 font-medium'>{myObj[index].description}</p>
        <div className='flex flex-row space-x-8'>
          <p className='mt-1'>{myObj[index].release_date}</p>
    </div>

    </div>
        <div className='flex flex-row justify-center items-center space-x-10 mt-10 '>
           <button  onClick={() => {onSwipe("left")}} className='buttons  hover:bg-blue-700 opacity-70 text-white text-2xl font-bold py-2 px-4 rounded'>Not Interested</button>
           <button  onClick={() => {goBack()}} className='buttons  hover:bg-blue-700 opacity-70 text-white text-2xl font-bold py-2 px-4 rounded'>Unswipe</button>
          <button  onClick={() => {onSwipe("right")}} className="buttons   hover:bg-blue-700 opacity-70 text-white text-2xl font-bold py-2 px-4 rounded">Watch</button>
        </div>
        {/* <h2 className='text-5xl'>{myObj[index].name}</h2> */}
        </div>
    

    </>
  )
}

export default Swipe

//bg-[url(https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/7TF4p86ZafnxFuNqWdhpHXFO244.jpg)]
//        <button style={{ backgroundColor:  '#c3c4d3' }} onClick={()    => goBack()}>Undo swipe!</button>

//"w-screen h-screen absolute inset-0 bg-cover bg-center blur-lg bg-[url("+myObj[myRef.current].backdrop_path+")]"}