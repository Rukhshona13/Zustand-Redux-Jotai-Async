import { configureStore } from "@reduxjs/toolkit";
import { toDoReducer } from "./Redux";





export const store=configureStore({
    reducer:{
        redux:toDoReducer
    }
})