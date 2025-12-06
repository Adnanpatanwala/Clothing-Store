import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../../Config/axiosConfig";



const initialState = {
    products:[],
    isLoading:true,
    error:"",
    singleProduct:{},
    sigleisLoading:true,
    singleError:"",
}
export const productStore = createSlice({
    name:"productStore",
    initialState,
    reducers:{

        clearError:(state)=>{
            return {...state,error: ""};
        }
        
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.pending,(state)=>{
            state.isLoading = true;
        }).addCase(fetchProducts.fulfilled,(state,action)=>{
            state.products = action.payload;  
            state.isLoading = false;
        }).addCase(fetchProducts.rejected,(state,action)=>{
            state.error =  {message : action.error.message,code:action.error?.code};
            state.isLoading = false;   
        })
        .addCase(singleProductFetch.pending,(state)=>{
            state.sigleisLoading = true;
        }).addCase(singleProductFetch.fulfilled,
            (state,action)=>{
                state.singleProduct = action.payload;
                state.sigleisLoading = false;
            }
        ).addCase(singleProductFetch.rejected,(state,action)=>{
            state.singleError = action.error;
            state.sigleisLoading = false;
        })
    }
});


export const fetchProducts = createAsyncThunk(
    "productStore/fetchProducts",
    async()=>{
        const response = await axiosInstance.get("/api/v1/product");
        return response?.data;
        
    }

);

export const singleProductFetch = createAsyncThunk(
    "productStore/singleProductFetch",
    async(id)=>{ 
        const response = await axiosInstance.get(`/api/v1/product/${id?.id}`);
        return response?.data;
    }
)

export const {clearError} = productStore.actions;
export default productStore.reducer;
