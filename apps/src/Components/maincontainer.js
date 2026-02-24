import React from 'react'
import { useSelector } from 'react-redux'
import Videotitle from './Videotitle'
import VideoBackground from './VideoBackground'

const Maincontainer = () => {

const movies = useSelector((store) => store.movieS.nowpalyingmovies);    console.log("movies"+ movies);
    if(!movies ||movies.length === 0 ) return;
    const mainmovie = movies[0];
    console.log(mainmovie)
    const {original_title,overview,id} = mainmovie;


  return (
    <div>
      <Videotitle title={original_title} overvie={overview}/>
      <VideoBackground movieid={id} />
      mainconatiner
    </div>
  )
}

export default Maincontainer
