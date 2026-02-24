import React from 'react'
import Movietitle from './Movietitle'
import { useSelector } from 'react-redux'

const Gptmoviesuggestion = () => {
  

        console.log("hi");
const data =useSelector((store)=>store.movieS.movilist);
                   // <Movietitle title = {"Most Watched"} movies ={data[0]} path ={data[0].poster_path} />

if(!data) return ;
console.log("bb",data);

    
  return (
    <div className='p-4  bg-black bg-opacity-70 overflow-x-auto mt-52 absolute'>
      <div>
                    <Movietitle title = {"Most Watched"} movies ={data[0]} />
                    <Movietitle title = {"Most Watched"} movies ={data[4]} />



      </div>
    </div>
  )
}

export default Gptmoviesuggestion


