
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { options } from "../Components/constant";
import { addplayingmovies } from '../Utils/Movieslice'
export const Usemovies = function X (){





const dispatchs = useDispatch();
async function list () {

  const data   =  await fetch('https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1', options);
debugger;
const json = await data.json();
console.log(json.results);

dispatchs(addplayingmovies(json.results));
debugger;
}
useEffect(()=>{
   list();
},[])

};