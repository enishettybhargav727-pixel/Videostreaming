import React from 'react'

const Videotitle = ({title,overvie}) => {
  return (
    <div className='pt-36 px-14  w-screen aspect-video absolute text-white bg-gradient-to-r'>
      <h1 className='text-4xl'>{title}</h1>
      <p className='py-4 w-1/4'>{overvie}</p>
      <div>

<button className='bg-white text-black m-2 px-10 py-1 rounded-md'> <span style={{ color: "Black", fontSize: "18px" }}>▶</span> Play</button>
<button className=' bg-black text-white px-8 py-1.5 rounded-md'>more info</button>

      </div>
    </div>
  )
}

export default Videotitle
