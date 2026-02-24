import React, { useRef } from 'react'
import { Logo } from './constant'
import language from './langauge'
import { useSelector } from 'react-redux'
import {openai} from './openai'
import { options } from './constant'
import {serchingmovies} from '../Utils/Movieslice'
import { useDispatch } from 'react-redux'

const GptseacrhBar = () => {
    const lan = useSelector ((store) => store.gpt.language)
    const seacrhtext = useRef(null);
    const dispatch = useDispatch();
    const grokkey =process.env.REACT_APP_GROK


async function list (d){

    const data = await  moviesapi(d);
    console.log("This is resolved promise Data");
      console.log(data);   // or return data

}

    /// below is the movie search api 
  async  function moviesapi (x){

    const data = await fetch(`https://api.themoviedb.org/3/search/movie?query=${x}&include_adult=false&language=en-US&page=1`,options)
    const result = await data.json();
      
    return result ;
    
    
 };

  // The above api is the api        
//          

const gptsearchclick = async () => {
  try {
    

    const x ="give latest movies";
    const  y=  "gives movies names with coma seperated values and no other extar inofrmation only movies names give only 5 movies  like Ex avatar,bhaubali,"
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${grokkey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "user", content: x + seacrhtext.current.value + y } 
        ],
        max_tokens: 500
      })
    });
    const data = await res.json();
    console.log(data.choices[0].message.content)
    const n = data.choices[0].message.content.split(",");
    /////////

const alldata = n.map((p)=>{
    return  moviesapi (p);

})
const reolvedpromise = await Promise.all(alldata);
console.log("This is resolved promise");
console .log(reolvedpromise);


const allMovies = reolvedpromise.map(a => a.results);
dispatch(serchingmovies(allMovies));

console.log("These are arrays",reolvedpromise[0].results);

    /////
   // console.log(n);
   // const param = n[0];
   // console.log("param",param);
//list (param);

  } catch (error) {
    console.log("Network Error:", error.status);
  }
};
    console.log(lan);
  return (
    <div className='gpt mt-20 ml-96 bg-black rounded-md z-20 h-12 bg-opacity-75'>
    <div className='ml-9 mt-0  w-96 '>
      <form  onClick={(e)=>e.preventDefault()} className=''>
<input  ref={seacrhtext} className="border-2 px-3 rounded-sm" type ="text" placeholder= {language[lan].placeholder}/>
<button onClick={ gptsearchclick } className='border-2 mr-7 pr-2 pl-2 my-2 ml-7 text-white rounded-sm'> {language[lan].search} </button>
      </form>
    </div>
    </div>
  )
}   

export default GptseacrhBar
