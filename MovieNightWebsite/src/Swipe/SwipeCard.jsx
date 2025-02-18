import React from 'react'
import TinderCard from 'react-tinder-card'

const SwipeCard = ({onSwipe, backdrop_path, poster_path}) => {

  return (
    
    <div>

        {/* <div className='cardContainer'>
                {db.map((movie, index) => (
                  <TinderCard
                    ref={childRefs[index]}
                    className='swipe'
                    key={character.name}
                    onSwipe={(dir) => swiped(dir, character.name, index)}
                    onCardLeftScreen={() => outOfFrame(character.name, index)}
                  >
                    <div
                      style={{ backgroundImage: 'url(' + character.url + ')' }}
                      className='card'
                    >
                      <h3>{character.name}</h3>
                    </div>
                  </TinderCard>
                ))}
              </div> */}


            <div className="w-screen h-screen absolute inset-0 bg-cover bg-center blur-lg" style={{ backgroundImage: 'url(' + backdrop_path + ')' }}>    </div>
        
        
            <div className="relative flex flex-col items-center justify-center z-10">
            <TinderCard 
              onSwipe={onSwipe}
              flickOnSwipe={true}
              preventSwipe={["up", "down"]}
            className= {poster_path}

              onCardLeftScreen={(direction) => {
                console.log(`${poster_path}`);
            }}
            
            >
              <img />
            </TinderCard>
            <div className='flex flex-row space-x-80'>
               <button  onClick={() => {onSwipe("left")}} className='buttons mt-15  hover:bg-blue-700 opacity-70 text-white text-2xl font-bold py-2 px-4 rounded'>Not Interested</button>
              <button  onClick={() => {onSwipe("right")}} className="buttons mt-15  hover:bg-blue-700 opacity-70 text-white text-2xl font-bold py-2 px-4 rounded">Watch</button>
            </div>
            </div>
        



    </div>
  )
}

export default SwipeCard

//bg-[url(https://media.themoviedb.org/t/p/w1066_and_h600_bestv2/7TF4p86ZafnxFuNqWdhpHXFO244.jpg)]
//bg-[url(https://www.themoviedb.org/t/p/w1280/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg)]
//bg-[url(https://www.themoviedb.org/t/p/w1280/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg)]