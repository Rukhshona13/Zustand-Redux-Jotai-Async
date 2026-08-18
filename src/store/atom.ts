import axios from "axios"
import { atom } from "jotai"

import { atomWithRefresh } from "jotai/utils"



const api="https://6a073311c83ba8ad9b3ea210.mockapi.io/products"




export const getUsers=atomWithRefresh(async ()=>{
    try {
      let {data}=await axios.get(api)  
      return data
    } catch (error) {
     console.log(error);
    }
})



export const deleteUsers=atom(null,async (get,set,id)=>{
    try {
        await axios.delete(`${api}/${id}`)
        set(getUsers)
    } catch (error) {
        console.log(error);
        
    }
})


export const addUsers=atom({},async (get,set,obj)=>{
    try {
        await axios.post(api,obj)
        set(getUsers)
    } catch (error) {
        console.log(error);
        
    }
})


export const editUsers=atom({},async (get,set,obj)=>{
    try {
        await axios.put(`${api}/${obj.id}`,obj)
        set(getUsers)
    } catch (error) {
        console.log(error);
        
    }
})





