import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const initialState={
value:[],
isLoading:false
}


const api="https://to-dos-api.softclub.tj/api/to-dos"


export const getUsers=createAsyncThunk("toDoSlice/getUsers",async ()=>{
    try {
        let {data}=await axios.get(api)
        return data.data
    } catch (error) {
        console.log(error);
        
    }
})


export const deleteUser=createAsyncThunk("toDoSlice/deleteUser",async (id,{dispatch})=>{
   try {
       await axios.delete(`${api}?id=${id}`)
        dispatch(getUsers())
    } catch (error) {
        console.log(error);
        
    } 
})



export const completed=createAsyncThunk("toDoSlice/completed",async (id,{dispatch})=>{
   try {
       await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
        dispatch(getUsers())
    } catch (error) {
        console.log(error);
        
    } 
})


export const addUser=createAsyncThunk("toDoSlice/completed",async (obj,{dispatch})=>{
   try {
       await axios.post(api,obj)
        dispatch(getUsers())
    } catch (error) {
        console.log(error);
        
    } 
})


export const editUser=createAsyncThunk("toDoSlice/editUser",async (obj,{dispatch})=>{
   try {
       await axios.put(`${api}?id=${obj.id}`,obj)
        dispatch(getUsers())
    } catch (error) {
        console.log(error);
        
    } 
})



const toDoSlice=createSlice({
    name:"users",
    initialState,
    reducers:{

    },
    extraReducers:(builder)=>{
builder.addCase(getUsers.pending,(state,{payload})=>{
state.isLoading=true
})
builder.addCase(getUsers.fulfilled,(state,action)=>{
state.isLoading=false
state.value=action.payload
})
builder.addCase(getUsers.rejected,(state,action)=>{
state.isLoading=false        
})
    }
})

export const toDoReducer=toDoSlice.reducer