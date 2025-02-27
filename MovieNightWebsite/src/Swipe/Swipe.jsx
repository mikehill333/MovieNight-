import React from 'react'
import Sidebar from '../Nav and Side bars/Sidebar'
import TinderCard from 'react-tinder-card'
import SwipeCard from './SwipeCard'
import { useRef, useState} from "react"
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import Cookies from 'js-cookie';
import { useNavigate, useLocation } from 'react-router-dom';



////////// CALLL THE APPPPPIIIIII////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
const fetchMovies= async () => 
{

}
const myObj = 
 [{"title":"Goodfellas","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/7TF4p86ZafnxFuNqWdhpHXFO244.jpg", "poster_path":"https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg" ,  "overview":"The true story of Henry Hill, a half-Irish, half-Sicilian Brooklyn kid who is adopted by neighbourhood gangsters at an early age and climbs the ranks of a Mafia family under the guidance of Jimmy Conway", "release_date": "21/12/2005","id":21, "genres":["Drama", "Crime"]},
  {"title":"Lady Vengeance ","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/wufzbjsLm0tUvbFOgGL6zzrJQe.jpg", "poster_path":"https://media.themoviedb.org/t/p/w600_and_h900_bestv2/3Oy3iLMqD79us2iAUD6fKqWebYU.jpg" ,  "overview":"Released after being wrongfully convicted and imprisoned for 13 years, a woman begins executing her elaborate plan of retribution", "release_date": "02/10/2006 ","id":22, "genres":["Horror", "Crime"]},
  {"title":"Sonic the Hedgehog 3","backdrop_path":"https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg", "poster_path":"https://www.themoviedb.org/t/p/w1280/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg" ,  "overview":"Sonic, Knuckles, and Tails reunite against a powerful new adversary, Shadow, a mysterious villain with powers unlike anything they have faced before. With their abilities outmatched in every way, Team Sonic must seek out an unlikely alliance in hopes of stopping Shadow and protecting the planet.", "release_date": "13/11/1905","id":23, "genres":["Family", "Action"]}
 
];

////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////











//https://i.scdn.co/image/ab6775700000ee854949b03aad2e1184348cf6ff

const Swipe = () => {
  // const [forceRender, setForceRender] = useState(0); // This will force re-render
  // const myRef= useRef(1); // Reference to store the current index without re-rendering
  const [index, setIndex] = useState(0);

  //Access the state passed from the handleSubmit function in the survey/quiz
  const location = useLocation();
  const { responseData } = location.state || {}; // If no state is passed, use an empty object

  //testing
  console.log("Received response data now in Swipe component: ", responseData)
  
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


  const navigate = useNavigate();

  const onSwipe = (direction) => {
    console.log(`You swiped ${direction}`);
    
    if (direction === "left") {

      setIndex((prevIndex) => {
        if (prevIndex + 1 < myObj.length) {
          console.log("Updated index:", prevIndex + 1);
          console.log(myObj.slice(index));
          return prevIndex + 1;
        } else {
          console.log("No more cards left to swipe.");
          navigate("/Quiz");
          return prevIndex; // Keep the index unchanged if at the last card
        }
      });
    } 
    else{
      Cookies.set('movieData', JSON.stringify(myObj[index]), { expires: 7 });
      navigate("/Match");
    }
  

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

  const handleMovieClick = (movieData) => {
    Cookies.set('movieData', JSON.stringify(myObj[index]), { expires: 7 });
  };




  return (
    <>


    <Sidebar className="left-0 top-0"/>
  
    <div className="w-screen h-screen absolute inset-0 bg-cover bg-center blur-lg"  style={{ backgroundImage: `url(${myObj[index].backdrop_path})` }}>    </div>
        
        
        <div className="relative flex flex-col items-center justify-center z-10 mt-100">

              <TinderCard
    key={myObj[index].title}
    onSwipe={(dir) => onSwipe(dir)}
    flickOnSwipe={true}
    preventSwipe={["up", "down"]}
    className="absolute h-[500px] w-[300px] shadow-lg rounded-lg bg-cover bg-center mb-150"
  >
    <img src={myObj[index].poster_path} alt={myObj[index].title} className="rounded-lg" style={{ userSelect: 'none' }} />
  </TinderCard>
  
  <div className='relative flex flex-col items-center justify-center z-10 mt-40'>
        <h2 style={{ userSelect: 'none' }} className='text-6xl font-extrabold'>{myObj[index].title}</h2>
        <p  style={{ userSelect: 'none' }} className='mt-5 font-medium'>{myObj[index].overview}</p>
        <div className='flex flex-row space-x-8'>
          <p style={{ userSelect: 'none' }} className='mt-1'>{myObj[index].release_date}</p>
    </div>

    </div>
    <div className='flex flex-row justify-center items-center space-x-10 mt-8'>
  <button onClick={() => {onSwipe("left")}} className='buttons hover:bg-red-700 hover:scale-150  opacity-70 text-white text-2xl font-bold py-2 px-4 rounded transition-all duration-300 ease-in-out'>
    
    <img src="src/Swipe/SwipButtonImages/pixil-frame-0 (2).png" alt="Not Interested" className="button-image h-10 w-10" />
    {/* Not Interested */}
  </button>
  <button onClick={() => {goBack()}} className='buttons hover:bg-blue-700 opacity-70 text-white text-2xl font-bold py-2 px-4 rounded'>
    Unswipe
  </button>
  {/* <motion.button whileHover={{scale: 50}} transition= {{duration: 0.125, ease: "easeInOut"}}> */}
  <Link to="/Match"
   className="buttons hover:bg-green-700 hover:scale-150 opacity-70 text-white text-2xl font-bold py-2 px-4 rounded transition-all duration-300 ease-in-out "
   onClick={() => handleMovieClick(myObj[index])} // Set cookie when the user clicks the link

   
   
   >
    <img src="src/Swipe/SwipButtonImages/pixil-frame-0 (1).png" alt="Watch" className="button-image h-10 w-10" />
    {/* Watch */}
  </Link>
  
</div>
{/* hover:bg-green-700 */}


        {/* <h2 className='text-5xl'>{myObj[index].name}</h2> */}
        </div>
    

    </>
  )
}

export default Swipe

//bg-[url(https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/7TF4p86ZafnxFuNqWdhpHXFO244.jpg)]
//        <button style={{ backgroundColor:  '#c3c4d3' }} onClick={()    => goBack()}>Undo swipe!</button>

//"w-screen h-screen absolute inset-0 bg-cover bg-center blur-lg bg-[url("+myObj[myRef.current].backdrop_path+")]"}

//rounded transition-all duration-300 ease-in-out