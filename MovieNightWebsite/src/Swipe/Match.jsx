import React from 'react';
import { useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import Sidebar from '../Nav and Side bars/Sidebar';
import { Link } from 'react-router-dom';



// GET more movie data {watch_provider (see fergus email),   runtime (integer), original_language,  production_companies (arrray of string names) - show firstfive, tagline- (string)     }


const Match = () => {
    
    const movie =  JSON.parse(Cookies.get('movieData'));

    const id= movie.id;



////////// CALLL THE APPPPPIIIIII based on id////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////

    const myObj= {};


////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////

  if (!movie) {
    return <div>No movie data available.</div>; // Fallback if there's no movie data
  }



  return (
    <>
         <Sidebar className="left-0 top-0"/>   
    <div className="w-screen h-screen absolute inset-0 bg-cover bg-center blur-lg"  style={{ backgroundImage: `url(${movie.backdrop_path})` }}>
        </div>

      <h1 className="relative flex flex-col items-center justify-center z-10 mt-80 text-2xl font-extrabold font-serif" style= {{backgroundColor: 'rgba(52, 52, 52, 0.2)'}}>Enjoy watching {movie.title}!</h1>


    </>
  );
};

export default Match;
