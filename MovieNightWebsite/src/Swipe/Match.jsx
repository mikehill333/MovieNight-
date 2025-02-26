import React from 'react';
import { useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import Sidebar from '../Nav and Side bars/Sidebar';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';



// GET more movie data {watch_provider (see fergus email),   runtime (integer), original_language,  production_companies (arrray of string names) - show firstfive, tagline- (string)     }


const Match = () => {
    
    const movie =  JSON.parse(Cookies.get('movieData'));

    const id= movie.id;
    let countryCode= "GB" ;  
    try{
        countryCode =  JSON.parse(Cookies.get('settings'))[0];
        console.log(countryCode);
    }
    catch 
    {
    }




////////// CALLL THE APPPPPIIIIII based on id////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////

    const myObj= {
        "title": "The Great Adventure",
        "watch_provider": {'AT': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=AT', 'providers': [{'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/cBN4jd4wPq6on0kESiTlevqvlnL.jpg', 'provider_name': 'maxdome Store'}, {'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/cBN4jd4wPq6on0kESiTlevqvlnL.jpg', 'provider_name': 'maxdome Store'}, {'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}]}, 'AU': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=AU', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/5vfrJQgNe9UnHVgVNAwZTy0Jo9o.jpg', 'provider_name': 'Microsoft Store'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/5vfrJQgNe9UnHVgVNAwZTy0Jo9o.jpg', 'provider_name': 'Microsoft Store'}, {'logo_path': '/pTnn5JwWr4p3pG8H6VrpiQo7Vs0.jpg', 'provider_name': 'YouTube'}]}, 'AZ': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=AZ', 'providers': [{'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}]}, 'BE': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=BE', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}]}, 'BG': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=BG', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}]}, 'CA': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=CA', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/d1mUAhpJpxy0YMjwVOZ4lxAAbeT.jpg', 'provider_name': 'Cineplex'}, {'logo_path': '/5vfrJQgNe9UnHVgVNAwZTy0Jo9o.jpg', 'provider_name': 'Microsoft Store'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/d1mUAhpJpxy0YMjwVOZ4lxAAbeT.jpg', 'provider_name': 'Cineplex'}, {'logo_path': '/5vfrJQgNe9UnHVgVNAwZTy0Jo9o.jpg', 'provider_name': 'Microsoft Store'}, {'logo_path': '/pTnn5JwWr4p3pG8H6VrpiQo7Vs0.jpg', 'provider_name': 'YouTube'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}]}, 'CH': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=CH', 'providers': [{'logo_path': '/47klot430ytIqldQUUx2avN45Sr.jpg', 'provider_name': 'blue TV'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}, {'logo_path': '/l5SFTF3l9l1KSgZJM7foAppUenz.jpg', 'provider_name': 'UPC TV'}, {'logo_path': '/47klot430ytIqldQUUx2avN45Sr.jpg', 'provider_name': 'blue TV'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}]}, 'CV': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=CV', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}]}, 'CY': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=CY', 'providers': [{'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}]}, 'CZ': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=CZ', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}]}, 'DE': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=DE', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/cBN4jd4wPq6on0kESiTlevqvlnL.jpg', 'provider_name': 'maxdome Store'}, {'logo_path': '/lrEigPPAhggq02q53uM8vdWAIUX.jpg', 'provider_name': 'MagentaTV'}, {'logo_path': '/dKh2TJ9lTWV0UIcDQGMnMyQ8AIN.jpg', 'provider_name': 'Videoload'}, {'logo_path': '/xo4zowa5gbKT4z65ZathH6H4Cdg.jpg', 'provider_name': 'Freenet meinVOD'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/pTnn5JwWr4p3pG8H6VrpiQo7Vs0.jpg', 'provider_name': 'YouTube'}, {'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/cBN4jd4wPq6on0kESiTlevqvlnL.jpg', 'provider_name': 'maxdome Store'}, {'logo_path': '/lrEigPPAhggq02q53uM8vdWAIUX.jpg', 'provider_name': 'MagentaTV'}, {'logo_path': '/dKh2TJ9lTWV0UIcDQGMnMyQ8AIN.jpg', 'provider_name': 'Videoload'}]}, 'DK': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=DK', 'providers': [{'logo_path': '/bnoTnLzz2MAhK3Yc6P9KXe5drIz.jpg', 'provider_name': 'Viaplay'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/sNmIwrniZZORvNJOmEuWGhwBJNf.jpg', 'provider_name': 'SF Anytime'}, {'logo_path': '/bnoTnLzz2MAhK3Yc6P9KXe5drIz.jpg', 'provider_name': 'Viaplay'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/sNmIwrniZZORvNJOmEuWGhwBJNf.jpg', 'provider_name': 'SF Anytime'}]}, 'EE': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=EE', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}]}, 'ES': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=ES', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}]}, 'FI': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=FI', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/sNmIwrniZZORvNJOmEuWGhwBJNf.jpg', 'provider_name': 'SF Anytime'}, {'logo_path': '/bnoTnLzz2MAhK3Yc6P9KXe5drIz.jpg', 'provider_name': 'Viaplay'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/sNmIwrniZZORvNJOmEuWGhwBJNf.jpg', 'provider_name': 'SF Anytime'}, {'logo_path': '/bnoTnLzz2MAhK3Yc6P9KXe5drIz.jpg', 'provider_name': 'Viaplay'}]}, 'GB': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=GB', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}, {'logo_path': '/pTnn5JwWr4p3pG8H6VrpiQo7Vs0.jpg', 'provider_name': 'YouTube'}]}, 'GH': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=GH', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}]}, 'GR': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=GR', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}]}, 'HK': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=HK', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}]}, 'HU': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=HU', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}]}, 'IE': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=IE', 'providers': [{'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg', 'provider_name': 'Sky Store'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}]}, 'IL': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=IL', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}]}, 'IN': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=IN', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/pTnn5JwWr4p3pG8H6VrpiQo7Vs0.jpg', 'provider_name': 'YouTube'}]}, 'IS': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=IS', 'providers': [{'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bnoTnLzz2MAhK3Yc6P9KXe5drIz.jpg', 'provider_name': 'Viaplay'}]}, 'IT': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=IT', 'providers': [{'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/6FDKQWcR6JfmRKLqezSsvGgRuUY.jpg', 'provider_name': 'Timvision'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/6FDKQWcR6JfmRKLqezSsvGgRuUY.jpg', 'provider_name': 'Timvision'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}]}, 'JP': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=JP', 'providers': [{'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}]}, 'KR': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=KR', 'providers': [{'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}]}, 'LT': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=LT', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}]}, 'LU': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=LU', 'providers': [{'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}]}, 'LV': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=LV', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}]}, 'MZ': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=MZ', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}]}, 'NL': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=NL', 'providers': [{'logo_path': '/nzjqsR28PVVp5GJAlHtbBArNKqN.jpg', 'provider_name': 'KPN'}, {'logo_path': '/lnOkJKyFl87mzqNebAbE8ADdHoB.jpg', 'provider_name': 'Pathé Thuis'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/lnOkJKyFl87mzqNebAbE8ADdHoB.jpg', 'provider_name': 'Pathé Thuis'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}]}, 'NO': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=NO', 'providers': [{'logo_path': '/bnoTnLzz2MAhK3Yc6P9KXe5drIz.jpg', 'provider_name': 'Viaplay'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/sNmIwrniZZORvNJOmEuWGhwBJNf.jpg', 'provider_name': 'SF Anytime'}, {'logo_path': '/tpfmd22xEapb1aW2gzjSM5104rx.jpg', 'provider_name': 'TV 2 Play'}, {'logo_path': '/bnoTnLzz2MAhK3Yc6P9KXe5drIz.jpg', 'provider_name': 'Viaplay'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/sNmIwrniZZORvNJOmEuWGhwBJNf.jpg', 'provider_name': 'SF Anytime'}, {'logo_path': '/tpfmd22xEapb1aW2gzjSM5104rx.jpg', 'provider_name': 'TV 2 Play'}]}, 'NZ': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=NZ', 'providers': [{'logo_path': '/iscLKFDwQlr0BAgVDBcuRapLiwC.jpg', 'provider_name': 'Neon TV'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/5vfrJQgNe9UnHVgVNAwZTy0Jo9o.jpg', 'provider_name': 'Microsoft Store'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/5vfrJQgNe9UnHVgVNAwZTy0Jo9o.jpg', 'provider_name': 'Microsoft Store'}]}, 'PL': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=PL', 'providers': [{'logo_path': '/jhMNVBV2UocEGepRkr9oFPD7Gpb.jpg', 'provider_name': 'Player'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/pTnn5JwWr4p3pG8H6VrpiQo7Vs0.jpg', 'provider_name': 'YouTube'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/mBliLuM0AbkRPGDoVa7IGxwC59b.jpg', 'provider_name': 'Premiery Canal+'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}]}, 'PT': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=PT', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/pTnn5JwWr4p3pG8H6VrpiQo7Vs0.jpg', 'provider_name': 'YouTube'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}]}, 'RO': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=RO', 'providers': [{'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}]}, 'SE': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=SE', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bnoTnLzz2MAhK3Yc6P9KXe5drIz.jpg', 'provider_name': 'Viaplay'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/sNmIwrniZZORvNJOmEuWGhwBJNf.jpg', 'provider_name': 'SF Anytime'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/bnoTnLzz2MAhK3Yc6P9KXe5drIz.jpg', 'provider_name': 'Viaplay'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}, {'logo_path': '/sNmIwrniZZORvNJOmEuWGhwBJNf.jpg', 'provider_name': 'SF Anytime'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}]}, 'SI': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=SI', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}]}, 'SK': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=SK', 'providers': [{'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}]}, 'TW': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=TW', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}]}, 'UA': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=UA', 'providers': [{'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/bZvc9dXrXNly7cA0V4D9pR8yJwm.jpg', 'provider_name': 'Rakuten TV'}]}, 'US': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=US', 'providers': [{'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/19fkcOz0xeUgCVW8tO85uOYnYK9.jpg', 'provider_name': 'Fandango At Home'}, {'logo_path': '/5vfrJQgNe9UnHVgVNAwZTy0Jo9o.jpg', 'provider_name': 'Microsoft Store'}, {'logo_path': '/aAb9CUHjFe9Y3O57qnrJH0KOF1B.jpg', 'provider_name': 'Spectrum On Demand'}, {'logo_path': '/seGSXajazLMCKGB5hnRCidtjay1.jpg', 'provider_name': 'Amazon Video'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg', 'provider_name': 'Google Play Movies'}, {'logo_path': '/pTnn5JwWr4p3pG8H6VrpiQo7Vs0.jpg', 'provider_name': 'YouTube'}, {'logo_path': '/19fkcOz0xeUgCVW8tO85uOYnYK9.jpg', 'provider_name': 'Fandango At Home'}, {'logo_path': '/5vfrJQgNe9UnHVgVNAwZTy0Jo9o.jpg', 'provider_name': 'Microsoft Store'}]}, 'ZA': {'link': 'https://www.themoviedb.org/movie/1241982-moana-2/watch?locale=ZA', 'providers': [{'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}, {'logo_path': '/9ghgSC0MA082EL6HLCW3GalykFD.jpg', 'provider_name': 'Apple TV'}]}}

        ,
        "runtime": 125,
        "original_language": "English",
        "production_companies": [
          "Adventure Films Inc.",
          "Global Entertainment Studios",
          "Skyline Productions",
          "Epic Studios",
          "Sunrise Entertainment"
        ],
        "tagline": "A journey beyond imagination."
      }

      function RuntimeToString(runtime)
      {

        let runtime_hours = Math.floor(runtime/60);
        if (runtime_hours>=1)
        {
            runtime = runtime- (60* runtime_hours);
            return `${runtime_hours} hour ${runtime} minutes`;
        }
        else{
            return `${runtime} minutes`;
        }

      }

      function WatchProvider(provider_list, user_location)
      {
        for (const code in provider_list)
        {
            if (code=== user_location)
            {
                return provider_list[code];
            }
        }
        return "";
      }

      function WatchProviderShow(country)
      {
        let returnString="";
        let providers= [];
        for (const provider of country)
        {
            if (!(providers.includes(provider.provider_name)))
            {
                providers.push(provider.provider_name);
                returnString+=provider.provider_name + ", ";
            }
        }
        return returnString.slice(0,-2);
      }


      function WatchProviders(country)
      {
        let returnString="";
        let providers= [];
        let providersReturn= [];
        for (const provider of country)
        {
            if (!(providers.includes(provider.provider_name)))
            {
                providers.push(provider.provider_name);
                providersReturn.push(provider);
                returnString+=provider.provider_name + ", ";
            }
        }
        return providersReturn;
      }
      
      
        
    //   https://media.themoviedb.org/t/p/original/


////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////

  if (!movie) {
    return <div>No movie data available.</div>; // Fallback if there's no movie data
  }


  let providersList = [];
  try{ 
    providersList= WatchProviders(WatchProvider(myObj.watch_provider, countryCode).providers);

  }
  catch{

  }





  return (
    <div>
    <Sidebar className="fixed left-0 top-0 z-20"/>   
    <div className= "ml-[-26px]">
    <div className="w-screen h-screen absolute inset-0 bg-cover bg-center blur-lg"  style={{ backgroundImage: `url(${movie.backdrop_path})` }}>
        </div>

<div className='flex flex-row relative '>
      {/* <h1 className="relative flex flex-col items-center justify-center z-10  text-2xl font-extrabold font-serif" style= {{backgroundColor: 'rgba(52, 52, 52, 0.2)'}}>Enjoy watching {movie.title}!</h1> */}
      <img src={movie.poster_path} className="rounded-lg w-160 h-200 mx-1" style={{ userSelect: 'none' }} />


      <div className='relative flex flex-col  z-10' style= {{backgroundColor: 'rgba(52, 52, 52, 0.2)'}}>
             <h1 className="relative flex flex-col items-center justify-center z-10  text-2xl font-extrabold font-serif">{movie.title}</h1> 
            <div className='flex flex-row items-center justify-center space-x-10 mt-3'>
                <p >  {RuntimeToString(myObj.runtime)}</p>
                <p>{movie.genres.join(', ')}</p>
                <p >{myObj.original_language}</p>
            </div>

            <p className='italic font-extralight mt-5'>{myObj.tagline}</p>
            
            <p className='font-bold mt-7'>{movie.overview}      <span className="text-gray-200 font-light mx-2"> {movie.release_date}</span></p>
      {/* <p>{myObj.production_companies.join(', ')}</p> */}

<div className='relative flex flex-row items-center justify-center z-10 mt-8'>
{providersList.map((provider, index) => (
        
            <div key={index} className="flex flex-col items-center justify-center space-y-2 m-3">
                <img
                src={`https://media.themoviedb.org/t/p/original/${provider.logo_path}`}
                className="w-16 h-16" // Adjust size of logos as needed
                />
                <p className="text-center max-w-[100px] overflow-hidden text-ellipsis whitespace-nowrap">{provider.provider_name}</p>
            </div>
        ))}
        </div>



        {providersList.length >0 ? ( <a href={WatchProvider(myObj.watch_provider, countryCode).link} className='font-extrabold text-xl bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600'>View Providers</a>): null}
        <Link to='/Swipe' className="text-red-600 hover:text-red-300 bg-red-500/30 text-lg font-bold px-2 py-3 mt-4 rounded-lg mb-10">Not For Me</Link>

      </div>
      </div>

    </div>
    </div>
  );
};

export default Match;
