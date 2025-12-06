import logo from './logo.svg';
import './App.css';
import AppRouter from './Routes/routes';
import { RouterProvider } from 'react-router-dom';
import Loader from './Components/Pages/Loader/Loader';
import {checkStatus} from "./Redux/Slices/AuthSlice/Auth"
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import Cookies from "js-cookie";




function App() {
  const dispatch = useDispatch();
  const accessToken = Cookies.get("accessToken"); 
  const refreshToken = Cookies.get("refreshToken"); 
   
  
  useEffect(()=>{
      dispatch(checkStatus());
  },[dispatch])
 

 

  return ( 
    <RouterProvider router={AppRouter} fallbackElement={<Loader/>}/>
  );
}

export default App;
