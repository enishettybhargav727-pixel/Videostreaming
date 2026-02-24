import React from 'react'
import { Cdnurl } from './constant'
const Moviecard = ({posterpath,names}) => {
      const randomRating = (Math.random() * 4 + 6).toFixed(1); // 6.0 to 10.0
  const stars = '⭐'.repeat(Math.round(randomRating / 2));
    
  return (
    <div className=' px-3 flex-shrink-0  ' >
        <img  className='w-25 h-60 object-cover rounded-md  hover:scale-110  duration-300' src={Cdnurl+posterpath} />
        <h1 className='text-white'>Rating {randomRating}/10</h1>
        <p className='text-gray-400 text-sm'>👁 1.2M views</p>
        <p className='text-blue-400 text-sm'>▶ Watch Now</p>

    </div>
  )
}

export default Moviecard
