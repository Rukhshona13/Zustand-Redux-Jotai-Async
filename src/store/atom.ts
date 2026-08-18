import axios from "axios";
import { atom } from "jotai";
import { atomWithRefresh } from "jotai/utils"

const api= "https://json-placeholder.mock.beeceptor.com/todos"




export const getTitles=atomWithRefresh(async ()=>{
    try {
        let {data}=await axios.get(api)
         console.log(data)
        return data
        
    } catch (error) {
        console.log(error);
        
    }
})


