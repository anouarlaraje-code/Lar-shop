import { configureStore } from "@reduxjs/toolkit";
 import SA from "./slice.jsx"
const Store=configureStore({
    reducer:{
        slide:SA
    }
})
export default Store;