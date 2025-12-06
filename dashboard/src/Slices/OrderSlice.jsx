import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
    orderLoading:false,
    Orders : []
}
 
const OrderSlice = createSlice({
    name:"orderSlice",
    initialState,
    reducers:{
        increase : (state)=>{
            state.count+=1;
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(getAllOrders.pending,(state)=>{
            state.orderLoading = true;
            console.log(process.env.REACT_APP_URL); 
        }).addCase(getAllOrders.fulfilled,(state,action)=>{
            state.orderLoading = false;
            state.Orders = [...action.payload];
        }).addCase(getAllOrders.rejected,(state,action)=>{
            state.orderLoading = false; 
        })
    }
});


export const getAllOrders = createAsyncThunk(
    "orderSlice/getAllOrders",
    async()=>{
        const  data = await fetch(`http://localhost:5000/api/v1/order`)
        const resp = await data.json();
        return resp;
    }
)


export const {increase} = OrderSlice.actions;

export default OrderSlice.reducer;