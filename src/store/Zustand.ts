import axios from "axios";
import { create } from "zustand";

const api="https://to-dos-api.softclub.tj/api/to-dos"


export const useData=create((set,get)=>({
    users:[],
    getUsers:async ()=>{
        try {
            let {data}=await axios.get(api)
            set(()=>({users:data.data}))
        } catch (error) {
           console.log(error);
        }
    },

deleteUser:async (id)=>{
    try {
        await axios.delete(`${api}?id=${id}`)
        get().getUsers()
    } catch (error) {
        console.log(error);
        
    }
},


addUser:async (obj)=>{
    try {
        await axios.post(api,obj)
        get().getUsers()
    } catch (error) {
        console.log(error);
        
    }
},

editUser:async (obj)=>{
    try {
        await axios.put(`${api}?id=${obj.id}`,obj)
        get().getUsers()
    } catch (error) {
        console.log(error);
        
    }
},

completed:async (id)=>{
    try {
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`,)
        get().getUsers()
    } catch (error) {
        console.log(error);
        
    }
},



}))