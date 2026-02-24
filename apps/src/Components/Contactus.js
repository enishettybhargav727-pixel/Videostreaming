import React, { useCallback, useMemo, useState } from 'react'

 const Contactus = () => {

const [text,settext]= useState('')
const [count,setcount]=useState(0);

const y =   useCallback(   function x(count){
console.log("addfunctionexcutes")
    return count *5
})
//usememo is code i used bewlo
const m = useMemo(()=>{

    return y(count)
},[count])

const d= (e)=>{
settext(e.target.value)

}

  return (
    <div> 
        <input    className='border-black border '  type="text"  value={text} onChange={d}  />
<button className='ml-2 border border-black'  onClick={()=>(setcount(count +1 ))}> click here</button>

<h1 > value={m} </h1>
    </div>
  )
}
export default Contactus

 