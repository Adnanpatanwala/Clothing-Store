import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../../Config/axiosConfig";
import Cookies from "js-cookie";

const initialState = {
    accessToken :  Cookies.get("accessToken"),
    refreshToken :  Cookies.get("refreshToken"),
    error:null,
    name : Cookies.get("name"),
    role:Cookies.get("role"),
    id:Cookies.get("id"),
    redirectPath : JSON.parse(localStorage.getItem("redirectPath")) || "/",

}

export const AuthStore = createSlice({
    name : "Auth",
    initialState,
    reducers:{
        logout:(state) =>{
            state.accessToken = null;
            state.refreshToken = null;
            state.name = null;
            state.role = null;
            state.id = null; 
            Cookies.remove("accessToken");
            Cookies.remove("refreshToken");
            Cookies.remove("name");
            Cookies.remove("id");
            Cookies.remove("role");

        },
        setLogin: (state,action)=>{ 
            console.log(action.payload);
            
            state.accessToken = action?.payload?.accessToken;
            state.refreshToken = action?.payload?.refreshToken;
            state.name = action?.payload?.user.name;
            state.role = action?.payload?.user.role;
            state.id = action?.payload?.user.id; 
        },
        checkStatus:()=>{},

        setRedirectPath:(state,action)=>{
            state.redirectPath = action.payload;
            localStorage.setItem("redirectPath",JSON.stringify(action.payload));
        }
    },  
});

 


export const {logout,setLogin,checkStatus,setRedirectPath} = AuthStore.actions;

export default AuthStore.reducer;