import { createSlice } from "@reduxjs/toolkit";
import language from "../Components/langauge";

const Gptslice = createSlice({



name :'gpt',
initialState:{
    showgptsearch :false,
    language :"en",
},
reducers :{

tooglegptsearchview:(state,action) =>{

state.showgptsearch =!state.showgptsearch;

},
selectedlanguage :(state,action) =>{

    state.language = action.payload;
}



},

});
export const { tooglegptsearchview,selectedlanguage }  = Gptslice.actions;
export default Gptslice.reducer;