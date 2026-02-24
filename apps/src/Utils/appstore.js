import { configureStore } from "@reduxjs/toolkit";
import userRedcure from './userslice';
import moviesReducer from './Movieslice';
import  gptredcuere from './Gptslice'


const appstore =configureStore({

    reducer :{
user:userRedcure,
movieS:moviesReducer,
gpt:gptredcuere,

    },



});
export default appstore;