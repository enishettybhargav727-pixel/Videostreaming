import React, { useEffect,lazy,Suspense } from 'react'
import Login from './Login'
import Browse from './Browse'
import { createBrowserRouter, useNavigate } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import { auth } from '../Utils/firebase.'
import { onAuthStateChanged } from 'firebase/auth'
import { useDispatch } from 'react-redux'
import { adduser ,removeuser} from '../Utils/userslice'
//import Contactus from './Contactus'

const Contactus = lazy(()=> import('./Contactus'))
const Body = () => {
  const dispatch =useDispatch();
  //const navigate =useNavigate();
  //in the above we dont nned to use use navigte where if that componet has router we have to use in thier child components
    const approuter =createBrowserRouter([
   {

    path :"/",
    element:<Login/>
   },
   {

    path :"/browse",
    element:<Browse />
   },
   {
     path :"/test",
    element:   <Suspense fallback={<h1>..loading</h1>}>
      <Contactus />
      </Suspense>

   }

    ]);
    useEffect(()=>{
      onAuthStateChanged(auth,(user)=>
{
  if(user){
    const {uid,email,displayName,photoURL} = user;
    dispatch(adduser({
      uid:uid,email:email,displayName:displayName
    }));
  }
  else{
//user is signed out
dispatch(removeuser());

  }
});
      
   },[]);
  return (
    <div >
      <RouterProvider  router={approuter}/>
    </div>
  )
}

export default Body
