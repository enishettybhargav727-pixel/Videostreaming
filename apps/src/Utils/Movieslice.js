import { createSlice } from "@reduxjs/toolkit";

const movieSlice =createSlice({

name:"movies",

initialState:{
    nowpalyingmovies:[],
    trailervideo :[],
    movilist :[],

},
reducers:{

addplayingmovies:(state,action)=>{
    state.nowpalyingmovies = action.payload ; 
},
addtrailervideo :(state,action)=>{
 state.trailervideo = action.payload;
},
 
serchingmovies:(state,action)=>{
state.movilist = action.payload; 
}

},




});
export const {addplayingmovies,addtrailervideo,serchingmovies} =movieSlice.actions;    
export default movieSlice.reducer;