// Header.js
import React, { useState } from 'react';
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from '../Utils/firebase.';
import { useNavigate } from 'react-router-dom';
import { useSelector ,dispatch, useDispatch} from 'react-redux';
import { useEffect } from 'react';
import { adduser ,removeuser} from '../Utils/userslice'
import Browse from './Browse';
import { Logo ,Icon} from './constant';
import { tooglegptsearchview } from '../Utils/Gptslice';
import { selectedlanguage } from '../Utils/Gptslice';



const Header = () => {
const navigate= useNavigate();
const dispatch = useDispatch();
const [langauge,setlang ] = useState("en");
  const Gpt = useSelector((store)=>store.gpt.showgptsearch);


//below is the code useselector is used to read or get the value from app store or alos known as redux store we can acces by .
//
const user =useSelector(store => store.user);
  function x (){
    console.log("hi");
signOut(auth).then(() => {
  // Sign-out successful.
  navigate("/");
}).catch((error) => {
  // An error happened.
});
  };

      useEffect(()=>{
        onAuthStateChanged(auth,(user)=>
  {
    if(user){
      const {uid,email,displayName,photoURL} = user;
      dispatch(adduser({
        uid:uid,email:email,displayName:displayName
      }));
      navigate("/Browse")

    }
    else{
  //user is signed out
  dispatch(removeuser());
  navigate("/")
  
    }
  });
        
     },[]);

     // hnalde gpt button click
     function Handleclick (){
dispatch(tooglegptsearchview());
console.log("gpt");
     }
  
  return (
    <div className="x  ">
      <img
       src ={Logo}
       // src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-12-03/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
        alt="Netflix Logo"  className='!w-32 !h-20'

      />
<div className='xy flex items-center gap-4 pr-6'>
  <select className=' rounded-sm h-7   bg-zinc-400 py-1'    onChange={(e)=>{
    dispatch(selectedlanguage(e.target.value));
  }}>
    
    <option value="en">English</option>
   <option value="te">Telugu</option>
   <option value="hi">Hindi</option>
  </select>
<button  onClick ={Handleclick} className='text-white cursor-pointer border-2 rounded-md border-white pr-1 pl-1 active:scale-95  '>{Gpt ?  "Gpt search" : "Home page"}</button>
      <button  onClick={x} className=' border-2 border-white text-neutral-50 pr-1 pl-1 rounded-md '> sign out</button>
      </div>
    </div>
  );
};

export default Header;
