import React from 'react'
import styled from 'styled-components';
import { MdOutlineError } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import {clearError} from "../../../Redux/Slices/products/Products";
import { useDispatch } from 'react-redux';



const ErrorMessage = ({error}) => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handlecloseError = () =>{
        if(error?.code==="ECONNABORTED" || error?.code==="ERR_BAD_REQUEST"){
            dispatch(clearError());  
            window.location.reload();
        }
    }

  return (
    <Wrapper> 
        <div className='errormsg_container'>
            <div className="errormsg_header">
            <MdOutlineError />
            </div>
            <h2>ERROR</h2>
            <div className='errormsg'>{error?.message}  </div>
            <button className='erromsg_btn' onClick={()=>handlecloseError()}>close</button>
        </div>
    </Wrapper>
  )
}

export default ErrorMessage;

const Wrapper = styled.div`
    position: fixed;
    top: 0px;
    left: 0px;
    width: 100vw;
    height: 100vh;
    background-color: rgb(0,0,0,0.5);
    z-index: 5;
    display: flex;
    justify-content: center;
    align-items: center;
    .errormsg_container{
        background-color: white;
        padding: 10px;
        border-radius: 10px;
        width: 250px;
        text-align: center;
        h2{
            margin: 0px;
            font-weight: 400;
        } 
    }
    .errormsg_header{
        color: #2d2d2d;
        font-size: 50px;
        text-align: center;
    }
    .errormsg{
        margin: 15px 0px;
        font-size: 14px;
    }
    .erromsg_btn{
        background-color: #2d2d2d;
        width: 90%;
        font-size: 14px;
        padding: 6px 20px; 
        border-radius: 8px;
        border: none;
        color: white;
    }
`