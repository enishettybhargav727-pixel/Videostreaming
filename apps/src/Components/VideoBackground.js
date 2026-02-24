import React, { useEffect } from 'react'
import { options } from './constant'
import { useDispatch, useSelector } from 'react-redux'
import { addtrailervideo } from '../Utils/Movieslice'
const VideoBackground = ({movieid}) => {

const dispatch = useDispatch();
const trailervideo = useSelector(store => store.movieS?.trailervideo);

//bewlow we are fecthing trailer
 const fetchdata = async function movielist () {
const data =   await fetch("https://api.themoviedb.org/3/movie/"+movieid+"/videos?language=en-US", options)
const json = await data.json();
console.log(json);

const trailer = json.results.filter((video)=>{

return video.type === "Trailer";
});
const filteredData = trailer.length !== 0 ? trailer[0]:json.results[0]
dispatch(addtrailervideo(filteredData));


console .log(trailer[0]);

 }    
 ///
 useEffect(()=>{
fetchdata();

 },[]);


  return (
    <div className='w-screen'>
      <iframe  className='w-screen aspect-video' src={"https://www.youtube.com/embed/"+ trailervideo?.key+"?&autoplay=1&mute=0"} title="YouTube video player"  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"></iframe>
    </div> 
  )
}

export default VideoBackground
