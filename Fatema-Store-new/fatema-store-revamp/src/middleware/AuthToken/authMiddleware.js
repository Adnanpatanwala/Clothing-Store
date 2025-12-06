import { toast } from "react-toastify";
import axiosInstance from "../../Config/axiosConfig";
import {logout,setLogin} from "../../Redux/Slices/AuthSlice/Auth";
import Cookies from "js-cookie";

const tokenMiddleWare = (store) => (next)=> async(action)=>{ 
    
    let isRefreshing = false;
    const accessToken = Cookies.get("accessToken");
    const refreshToken = Cookies.get("refreshToken");
   
       
    if(!accessToken && !refreshToken && action.type==="Auth/checkStatus"){   
            store.dispatch(logout());
    }

    return next(action);
}

export default tokenMiddleWare;