import React, { useEffect, useState } from 'react' 
import Loader from '../../Components/Common/Auth/Loader';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import {checkStatus, logout,setRedirectPath} from "../../Redux/Slices/AuthSlice/Auth";

const PrivateRoute = ({children}) => { 

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const accessToken = useSelector((state)=>state.Auth.accessToken);
    const refreshToken = useSelector((state)=>state.Auth.refreshToken);
    const role = useSelector((state)=>state.Auth.role);

    const location = useLocation(); 
    useEffect(()=>{ 
      if(!location.pathname.startsWith("/auth")){
      dispatch(setRedirectPath(location.pathname));
      }
    },[location.pathname])
 
    const checkTheStatus = (accessToken,refreshToken,role) =>{
    if(!accessToken && !refreshToken){
      toast.info("Token expired. Plz login again");
      dispatch(logout());
      navigate("/auth/login");
    }

    if (!accessToken && refreshToken) {
      dispatch(checkStatus());
      if (role !== "user") {
            navigate(-1);  
      }
   }
   
   if (accessToken && refreshToken && role !== "user") {
        navigate(-1);  
   }
   
  }

  useEffect(()=>{
    checkTheStatus(accessToken,refreshToken,role);
  },[])

  return ( 
    <>
    {children}
    </>
  )
}

export default PrivateRoute