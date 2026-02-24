import React, { useEffect } from 'react'
import Header from './Header'
import { options } from './constant'
import { useDispatch } from 'react-redux'
import { addplayingmovies } from '../Utils/Movieslice'
import { Usemovies } from '../hooks/customhooks'
import Maincontainer from './maincontainer'
import Secondaryconatiner from './Secondaryconatiner'
import Gptsearch from './Gptsearch'
import { useSelector } from 'react-redux'
import GptseacrhBar from './GptseacrhBar'

const Browse = () => {
  const Gpt = useSelector((store)=>store.gpt.showgptsearch);
    const Gpts = useSelector((store)=>{
     return  store.gpt.showgptsearch ;
    });


  Usemovies();

  return (
    <div>
      <p></p>
     { !Gpt && <Gptsearch /> }
     <Header /> 
 
     { Gpt &&  <Maincontainer />}
     { Gpt  && <Secondaryconatiner/> }
    </div>
  )
}

export default Browse
