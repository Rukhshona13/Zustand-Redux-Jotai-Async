import axios from "axios";
import { create } from "zustand";


const api="https://6a073311c83ba8ad9b3ea210.mockapi.io/products"

export const useZustand=create((set,get)=>({
 users2:[],
    getJobs:async ()=>{
        try {
         let {data}=await axios.get(api)   
         set(()=>({users2:data}))
         
        } catch (error) {
            console.log(error);
            
        }
    }
}))

