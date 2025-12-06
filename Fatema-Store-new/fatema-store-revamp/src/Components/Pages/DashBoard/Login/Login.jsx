import React, { useState } from "react";
import LoginOrRegister from "../../../Common/Auth/LoginOrRegister";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { FaRegEye } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa6";
// import axios from 'axios';
import { useNavigate } from "react-router-dom";
import "react-phone-number-input/style.css";
import { PhoneInput } from 'react-international-phone' 
import 'react-international-phone/style.css';
import Button from "../../../Molecules/Button";
import { useForm } from "react-hook-form";
import { isValidPhoneNumber } from "libphonenumber-js";
import {login} from "../../../../Services/authServices";
import { useCookies } from "react-cookie";
import { useDispatch, useSelector } from "react-redux";
import { PasswordField } from "../../../Common/Auth/PasswordField";


const Login = () => {
  const [view, setView] = useState({ open: false, type: "password" });
  const [check, setCheck] = useState(true);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loginrq,setLoginrq] = useState(false);
  
  
  const [cookies, setCookie, removeCookie] = useCookies();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const path = useSelector((state)=>state.Auth.redirectPath);


  const onSignIn = (data) =>{
    const payload = {
      email : data.phone,
      password : data.password
    }
    return login(payload,dispatch,navigate,path,setLoginrq  );
  }


  



  const onPasswordToggel = (e) => {
    e.preventDefault();
  };


  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    setError,
    formState:{errors,isSubmitted}
  } = useForm({defaultValues:{phone:""}});


  const validatePhone = (phone) => {
    const isValidPhone = isValidPhoneNumber(phone);
    if (!isValidPhone) {
      setError("phone", {
        type: "minLength",
        message: "Phone number is required",
      });
    } else {
      clearErrors("phone");
    }
    setValue("phone", phone, { shouldValidate: true });
  };

  return (
    <Wrapper>
      <div className="login-container">
        <LoginOrRegister />
        <div className="right-container-login">
          <form className="login-center-container" onSubmit={handleSubmit(onSignIn)}>
            <div className="headers">
          <h2>Login </h2>
         <h4>Nice to see you again!</h4>
            </div>


            {/* Phone-----     */}
            <div className="phone_input_container">

            <div className={`${errors.phone && isSubmitted ? "error_active":""}  phone_input_field`}>
            <PhoneInput
              defaultCountry="in"
              value={phone}
              onChange={(phone) => validatePhone(phone)} 
              />
               </div>

               {/* error    */}
               {
                   <p className="error_msg">
                   {isSubmitted && errors.phone && "Phone number is required"}
                </p>
                }
                </div>


            {/* password ------ */}
            <div className="password-input_container">

            <PasswordField placeholder={"Enter password"} register={register("password",{required:"phone number is required"})}/>
           

            </div>
              {/* error    */}
              {
                <p className="error_msg">
                   {isSubmitted && errors.password && "Password is required"}
                </p>
              }

            <div className="forgot-container">
              <span className="togglebtn">
                {/* <ToggleBtn check={check}  /> */}
                <h5>Remember me</h5>
              </span>
              <NavLink className="forgotpassword">forgot password?</NavLink>
            </div>


            <Button className="signin" type="submit" text="Sign in" isLoading={loginrq}></Button>


            <div className="register-container">
              <h5>Don't have an account?</h5>
              <NavLink className="register" to="/auth/register">
                Get Started
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </Wrapper>
  );
};

export default Login;

const Wrapper = styled.div`
  position: fixed;
  top: 0%;
  left: 0%;
  width: 100%;
  height: 100%;
  background: white;
  z-index: 1;

  .login-container {
    display: grid;
    grid-template-columns: 60% 40%;
    height: 100%;
  }

  .error_msg{
    color:#ff0000;
    font-size: 12px;
    font-weight: 500; 
    margin: 5px;
  }

  .error_active{
    border: 1px solid #ff0000 !important;
  }

  .headers h2{ 
    margin:0px;
    font-weight: 500;

  }
  .headers h4{
    font-weight: 100;
    margin: 15px 0px;
  }
  .headers{
    margin-bottom: 30px;
    text-align: center;
  }

  .login-center-container {
    width: 360px;
    margin: auto;
    display: block;
  }
  .right-container-login {
    display: flex;
    align-items: center;
  }
  .PhoneInput {
    margin: 20px 0px;
  }
  .login-center-container .password-input_field  {
    width: 88%;
    padding: 10px 20px;
    background-color: #f6f6f6;
    border: 0.1px solid #d2d2d2;
    border-radius: 8px;
}
.phone_input_container{
    margin-bottom: 15px;

}
.phone_input_field {
    background-color: #f6f6f6;
    border-radius: 6px;
    input, .password-input input{
        border: 0.1px solid #d2d2d2;
        padding: 10px;
        background-color: #f6f6f6;
        width: 100%;
        border-top-right-radius: 8px;
        border-bottom-right-radius: 8px;
      }

  }
  .login-center-container h4 {
    font-size: 18px;
    font-weight: 500;
  }

  .react-international-phone-country-selector button{
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
    width: 60px;
  }
  .signin {
    width: 100%;
    padding: 6px 0px;
    background-color: #2d2d2d;
    color: white;
    font-weight: 500;
    border: none;
    border-radius: 8px;
    padding: 10px;
    cursor: pointer;
  }
  .forgot-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 15px 0px;
  }
  .forgotpassword {
    font-size: 12px;
    text-decoration: none;
    color: gray;
    font-weight: 500;
  }
  .register {
    font-size: 14px;
    color: #db6b97;
    text-decoration: none;
  }
  .register-container {
    display: flex;
    justify-content: center;
    margin-top: 20px;
    gap: 15px;
    font-weight: 500;
    h5{
        margin: 0px;
    }
  }
  .togglebtn {
    display: flex;
    align-items: center;
    gap: 10px;
    h5 {
      font-size: 12px;
      color: gray;
      font-weight: 300;
      margin: 0px;
    }
  }
  .password-input {
    position: relative;
  }
  .password-input input{
        border: 0.1px solid #d2d2d2;
        padding: 10px 20px;
        background-color: #f6f6f6;
        width: 100%;
        border-radius: 8px;
        box-sizing: border-box;
        padding-right: 40px;

      }
  .eye-btn {
    border: none;
    background: none;
    font-size: 20px;
    position: absolute;
    right: 10px;
    bottom: 3px;
    cursor: pointer;
  }

  @media screen and (min-width: 766px) and (max-width: 991px) {
    .bottom-img img {
      width: 500px;
    }
    .login-center-container {
      padding: 25px;
    }
  }

  @media screen and (max-width: 767px) {
    .login-container {
      display: block;
    }
    .login-center-container h4 {
      font-size: 16px;
    }
    .bottom-img img {
      max-width: 300px;
      min-width: 280px;
    }
    .bottom-img {
      right: 0px;
    }
    .left-container-login img {
      margin-left: 10px;
      margin-top: 15px;
      width: 80px;
    }
    .right-container-login {
      position: absolute;
      top: 30%;
      left: 50%;
      transform: translate(-50%, -30%);
      background-color: white;
      padding: 20px;
      border-radius: 10px;
      width: 85%;
      max-width: 400px;
      box-sizing: border-box;
    }
    .login-center-container input {
      box-sizing: border-box;
      width: 100%;
    }
    .forgot-container {
      display: block;
    }
    .forgotpassword {
      display: block;
      text-align: right;
    }
    .register-container h5,
    .register {
      font-size: 12px;
      margin: 0px ;
    }
    .register-container {
      gap: 0px;
      justify-content: space-between;
    }
  }
`;
