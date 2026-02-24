import { options } from "./constant";
 export  async  function moviesapi (){
const data = await fetch('https://api.themoviedb.org/3/search/movie?query=%22bahubali%22&include_adult=false&language=en-US&page=1',options)
const result = await data.json();
return result;

     }
