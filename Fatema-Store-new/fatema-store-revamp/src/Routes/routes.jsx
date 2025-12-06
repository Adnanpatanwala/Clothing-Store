import React, { useEffect } from 'react'
import { createBrowserRouter, NavLink, Outlet, useLocation } from 'react-router-dom';
import Home from '../Components/Pages/DashBoard/Home/Home';
import { Error } from '../Components/Pages/Error/Error';
import NavBar from '../Components/Pages/organisms/NavBar';
import Shop from '../Components/Pages/DashBoard/Shop/Shop';
import { About } from '../Components/Pages/DashBoard/About/About';
import Contact from '../Components/Pages/DashBoard/Contact/Contact';
import Footer from '../Components/Pages/organisms/Footer';
import Cart from '../Components/Pages/DashBoard/Cart/Cart';
import Login from '../Components/Pages/DashBoard/Login/Login';
import Register from '../Components/Pages/DashBoard/Register/Register';
import Address from '../Components/Pages/DashBoard/Address/Address';
import PrivateRoute from './PrivateRoute/PrivateRoute';
import SingleProduct from '../Components/Pages/DashBoard/SingleProduct/SingleProduct';
import { useDispatch } from 'react-redux';
import {setRedirectPath} from "../Redux/Slices/AuthSlice/Auth"
import EmailVerify from '../Components/Pages/Email/EmailVerify';

const Layout = () =>{
  const location = useLocation();
  const dispatch = useDispatch();
  useEffect(()=>{ 
    dispatch(setRedirectPath(location.pathname));
  },[location.pathname])
return (
  <>
  <NavBar/>
  <Outlet/>
  <Footer/>
  </>
)
}

const AuthLayout = () =>{
  return (
    <>
    <Outlet/>
    </>
  )
}
 

  const AppRouter = createBrowserRouter([
  {
    path:'/',
    element:<>
    <NavBar/>
    <Home/>
    <Footer/>
    </>,
    errorElement:<Error/>,
  },
  {
    path:'validate-email',
    element:<EmailVerify/>,
    errorElement:<Error/>,
  },
  {
    path:'public',
    element:<Layout/>,
    errorElement:<Error/>,
    children:[
      {
        path:'',
        element:<NavLink  to="/"/>
      },
      {
        path:'shop',
        element:<Shop/>
      },
      {
        path:'shop/:id',
        element:<SingleProduct/>
      },
      {
        path:'about',
        element:<About/>
      },
      {
        path:'contact',
        element:<Contact/>
      },
      {
        path:'cart',
        element:<Cart/>
      },
     
    ]
  },
  {
    path:"auth",
    element:<AuthLayout/>,
    errorElement:<Error/>,
    children:[
      {
        path:"login",
        element:<Login/>
      },
      {
        path:"register",
        element:<Register/>
      },
    ]

  },
  {
    path:"private",
    element:<Layout/>,
    errorElement:<Error/>,
    children:[
      {
        path:"address",
        element: <PrivateRoute>
          <Address/>
        </PrivateRoute>
      },
    ]
  }
])

export default AppRouter;