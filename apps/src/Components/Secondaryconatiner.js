import React from 'react'
import { useSelector } from 'react-redux';
import Movietitle from './Movietitle';

const Secondaryconatiner = () => {

  const movies = useSelector(store => store.movieS);
  console.log(movies);

  
  return (
    <div className='uuu'>
      <Movietitle title = {"Most Watched"} movies ={movies.nowpalyingmovies} path ={movies?.nowpalyingmovies?.[0]?.poster_path} />;
      <Movietitle title = {"Blockbuster Hits"} movies ={movies.nowpalyingmovies} path ={movies?.nowpalyingmovies?.[0]?.poster_path} />;
      <Movietitle title = {"Popular"} movies ={movies.nowpalyingmovies} path ={movies?.nowpalyingmovies?.[0]?.poster_path} />;
      <Movietitle title = {"Trending"} movies ={movies.nowpalyingmovies} path ={movies?.nowpalyingmovies?.[0]?.poster_path} />;
      <Movietitle title = {"NowPlaying"} movies ={movies.nowpalyingmovies} path ={movies?.nowpalyingmovies?.[0]?.poster_path} />;

    </div>
  )
}

export default Secondaryconatiner
