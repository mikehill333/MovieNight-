import React from 'react';
import { useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';

const Match = () => {
// setting and using cookies
    // const getCookie = (name) => {
    //     const cookieArr = document.cookie.split(';');
    //     for (let i = 0; i < cookieArr.length; i++) {
    //       let cookie = cookieArr[i].trim();
    //       if (cookie.startsWith(name + '=')) {
    //         return decodeURIComponent(cookie.substring(name.length + 1)); // decode and return cookie value
    //       }
    //     }
    //     return null; // Return null if cookie is not found
    //   };


    //   const movie = JSON.parse(getCookie('movieData'));
    const movie =  JSON.parse(Cookies.get('movieData'));

  if (!movie) {
    return <div>No movie data available.</div>; // Fallback if there's no movie data
  }



  return (
    <div>
      <h1>Enjoy watching {movie.name}!</h1>
      <p>{movie.description}</p>
      <img src={movie.poster_path} alt={movie.name} />
      <p>Release Date: {movie.release_date}</p>
    </div>
  );
};

export default Match;
