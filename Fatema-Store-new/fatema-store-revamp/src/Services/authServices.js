 
import axiosInstance from "../Config/axiosConfig";
import {setLogin} from "../Redux/Slices/AuthSlice/Auth"
import Cookies from "js-cookie";
import { toast } from "react-toastify";


export const login = async(payload,dispatch,navigate,path,setLoginrq) =>{
    setLoginrq(true);
    try {
        
    const response = await axiosInstance.post("/api/v1/login",payload);
    
    
    if(response.status===200){  
        const accessToken = response?.data?.accessToken;
        const refreshToken = response?.data?.refreshToken
        Cookies.set("accessToken",accessToken);
        Cookies.set("refreshToken",refreshToken);
        Cookies.set("name",response?.data?.user.name);
        Cookies.set("role",response?.data?.user.role);
        Cookies.set("id",response?.data?.user.id);
        dispatch(setLogin({accessToken:accessToken,refreshToken:refreshToken,user:response?.data?.user}));
        toast.success("Login Successful");
        navigate(path);
        setLoginrq(false);

    }  
} catch (error) {  
    toast.error(error.response?.data?.error?.msg || error.response.data);
    setLoginrq(false);
}
}


export const registration = async(payload,setPopup,setVerifyBtnLoading)=>{
    
      
    try {
        setVerifyBtnLoading(true);
        const response = await axiosInstance.post("/api/v1/verify/sentotp",{payload});
        console.log(response);
        
        if(response){ 
            toast.success(response.data)
            setPopup(true);
            setVerifyBtnLoading(false);
        }
    } catch (error) { 
        // console.log(error);
        toast.error(error?.response?.data?.error?.msg);
        setVerifyBtnLoading(false);
    }
}


export const verifyOTP = async(data,userData,setPopup,setIsLoading,navigate)=>{
    try {
        setIsLoading(true);
        
        const response = await axiosInstance.post("/api/v1/register",{otp:data?.otp,...userData});
        console.log(response);


        if(response.status === 201){
            
        toast.success(response.data);
        toast.info("A verification link has been sent to your email");
        setIsLoading(false);
        setPopup(false);
        navigate("/auth/login");    
    }
    
} catch (error) {
    toast.error(error?.response?.data?.error?.msg);
            setPopup(false);
            setIsLoading(false); 
    }
}


export const logout= async(navigate) => {
    try {
        const response = await axiosInstance.delete("/api/v1/logout");
         navigate("/auth/login");
    } catch (error) { 
        toast.error(error?.response.data?.error?.msg || error?.response.data);
         
    }
}