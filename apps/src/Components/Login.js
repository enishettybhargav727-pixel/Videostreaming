// Login.js
import React, { useRef, useState } from 'react';
import Header from './Header';
import '../netflix.css';
import '../App.css';
import { validatedata } from '../Utils/Validate';
import { auth } from '../Utils/firebase.';
import {  createUserWithEmailAndPassword } from "firebase/auth";
import {  signInWithEmailAndPassword } from "firebase/auth";
import { Navigate, useNavigate } from 'react-router-dom';
import { getAuth, updateProfile } from "firebase/auth";

import Browse from './Browse';


const Login = () => {

  const [issignin,setsignin]=useState(true);
  const [message ,setmessage] =useState(null);
  const navigate =useNavigate();

  const toggle=()=>{
    setsignin(!issignin);

  };
  const mail=useRef(null);
  const password =useRef(null);
  const name =useRef(null);

  const handlebutton = ()=>{
    
debugger;


//const message = validatedata(mail.current.value,password.current.value,name?.current?.value || "");setmessage(message);
const messages = validatedata(mail.current.value,password.current.value,name?.current?.value,issignin);


if(!issignin){

  
createUserWithEmailAndPassword( auth,
  mail.current.value,      // <-- actual email string
  password.current.value   // <-- actual password string
)  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log(user);
    setmessage("Registered successfully ✅");
      //      navigate("/Browse")
            updateProfile(user, {
  displayName: name.current.value, photoURL: "https://example.com/jane-q-user/profile.jpg"
}).then(() => {
  // Profile updated!
              //navigate("/Browse")

  // ...
}).catch((error) => {
  // An error occurred
  // ...
  setmessage(error.message);
});


    // ...
  })
  .catch((error) => { const errorCode = error.code;
const errorMessage = error.message;
    setmessage(errorMessage);
    console.log(errorCode + errorMessage);
    // ..
  });

}
else{
////////
signInWithEmailAndPassword(auth, mail.current.value, password.current.value)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user);

        setmessage("You have signed in successfully ✅");
        navigate("/Browse")

    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
        console.log(errorMessage);

  });


   }



  }



    
  
  return (
   
    <div  className="logo-container">
      <Header/>
      <div>
          <img src = 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'></img>


      </div>
        <form  onSubmit={(e)=>{e.preventDefault();

        }} className="d">
          <p>{issignin ? "Sign in":"Sign Up"}</p>
          <br></br>
          {!issignin && ( <br></br>)}
          {!issignin && (<input ref={name} type="text"placeholder="Enter Name"className="p-2 m-2"/>)}
          {!issignin && ( <br></br>)}
          <input   ref={mail} type="text"  placeholder='Email address' className='p-2 m-2' />
          <br></br>
          <input  ref={password} type="password" placeholder='password'  className="p-2 m-2" />
          <br></br>
          <button  onClick={handlebutton} className='p-4 m-4'>{issignin ? "Sign in":"Sign Up"}</button>
          <p className='text-red-500 !bg-none !text-red-500  font-medium ' >{message}</p>

          <p className='cursor-pointer' onClick={toggle}>{issignin ? "New to MovieFlix ? Sign up Now":"Already Registred ? Sign in Now"}</p>



        </form>

      
    </div>
  );
};

export default Login;
