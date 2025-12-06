import OrderSlice from "../Slices/OrderSlice";
import  { configureStore }  from "@reduxjs/toolkit";
 
export const OrderStore = configureStore({
    reducer:{
        orderSlice : OrderSlice
    }
})
 