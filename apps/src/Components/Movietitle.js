import React from 'react'
import Moviecard from './Moviecard'

const Movietitle = ({title,movies}) => {

  return (
    <div>
     <div className=''>
     <p className='mx-3.5 py-1 text-white'> {title}</p>   
    <div className='flex '>
    { movies?.map((movie) => movie?.poster_path !== ""  &&    movie?.poster_path !== null && ( 

        <Moviecard key = {movie?.id} posterpath = {movie?.poster_path}  names={movie?.original_title}/>
        
        ))}

    </div>
     </div>

    </div>
  )
}

export default Movietitle
