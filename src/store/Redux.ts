import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";



const api="https://6a073311c83ba8ad9b3ea210.mockapi.io/data"

const initialState={
    users1:[],
    isLoading:false
}


export const getUsers=createAsyncThunk("toDoSlice/getUsers",async ()=>{
    try {
      let {data}=await axios.get(api)  
      return data
    } catch (error) {
      console.log(error);
        
    }
})


const toDoSlice=createSlice({
    name:"redux",
    initialState,
    reducers:{

    },
    extraReducers:(builder)=>{
builder.addCase(getUsers.pending,(state,action)=>{
    state.isLoading=true
})
.addCase(getUsers.fulfilled,(state,action)=>{
    state.isLoading=false
    state.users1=action.payload
})
.addCase(getUsers.rejected,(state,action)=>{
    state.isLoading=false
})
    }
})




export const toDoReducer=toDoSlice.reducer