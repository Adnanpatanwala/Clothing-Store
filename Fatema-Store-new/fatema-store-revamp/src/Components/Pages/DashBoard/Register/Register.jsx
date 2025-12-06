import React, { useRef, useState } from "react";
import styled from "styled-components";
import LoginOrRegister from "../../../Common/Auth/LoginOrRegister";
import { PhoneInput } from "react-international-phone";
import { useForm } from "react-hook-form";
import { isValidPhoneNumber } from "libphonenumber-js";
import Button from "../../../Molecules/Button";
import OtpPop from "./OtpPop";
import { PasswordField } from "../../../Common/Auth/PasswordField";
import { useNavigate } from "react-router-dom";
import {registration} from "../../../../Services/authServices"
 

const Register = () => { 

  const [phone, setPhone] = useState("");
  const [showPopup,setPopup] = useState(false); 
  const [verifyBtnLoading,setVerifyBtnLoading] = useState(false);
  const [userData,setUserData] = useState({});
  
 
  const handlesubmitVerify = (data) => {
      setUserData(data);
      console.log("handlesubmitVerify"); 
      registration(data,setPopup,setVerifyBtnLoading);
  };

  

  

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    setError,
    watch,
    formState: { errors, isSubmitted },
  } = useForm({ defaultValues: { phoneno: "" } });

  const validatePhone = (phone) => {
    const isValidPhone = isValidPhoneNumber(phone);
    if (!isValidPhone) {
      setError("phoneno", {
        type: "minLength",
        message: "Phone number is required",
      });
    } else {
      clearErrors("phoneno");
    }
    setValue("phoneno", phone, { shouldValidate: true });
  };

  const password = watch("password");
  const phoneno = watch("phoneno");

  return (
    <Wrapper className="page">
      <div className="login-container">
        <LoginOrRegister />
        <div className="right-container-login">
          <form
            className="register-center-container"
            onSubmit={handleSubmit(handlesubmitVerify)}
          >
            <h4>Register </h4>
            {/* name */}
            <div className="name">
              <div className="firstname_container">
                <input
                  type="text"
                  placeholder="First Name"
                  className="firstname"
                  {...register("firstname", { required: true })}
                />
                {
                  <p className="error_msg">
                    {isSubmitted && errors.firstname && "Firstname is required"}
                  </p>
                }
              </div>

              <div className="lastname_container">
                <input
                  type="text"
                  placeholder="Last Name"
                  className="lastname"
                  {...register("lastname", {
                    required: "lastname is required",
                  })}
                />
                {
                  <p className="error_msg">
                    {isSubmitted && errors.lastname && "Lastname is required"}
                  </p>
                }
              </div>
            </div>
            {/* phone no  */}
            <div className="phone-no">
              
                <div 
                  className={`phone_input_field ${
                    errors.phoneno && isSubmitted ? "error_active" : ""
                  }`}
                >
                  <PhoneInput
                    defaultCountry="in"
                    value={phoneno}
                    onChange={(phone) => validatePhone(phone)}
                  />
                </div>

                {/* error    */}
                {
                  <p className="error_msg">
                    {isSubmitted && errors.phoneno && "Phone number is required"}
                  </p>
                }
            </div>
            <div className="email">
              <input
                type="email"
                placeholder="email"
                {...register("email", { 
                  required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
                })}
              />
              {
                <p className="error_msg">
                  {isSubmitted && errors.email && `${errors.email.message}`}
                </p>
              }
            </div>
            <div className="password">
              

              <PasswordField 
              placeholder={"password"}
              register={register("password", { 
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters long",
                  },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
                    message:
                    "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
                  },
                  
                })}/>
              
              {
                <p className="error_msg">
                  {isSubmitted && errors.password && `${errors.password.message}`}
                </p>
              }
            </div>







            <div className="confirm-password">
          

              <PasswordField placeholder={"confirm password"} register={register("confirmPassword",
                   { 
                    required: "Confirm password is required",
                    validate:(value)=>value == password || "Passwords do not match",
                  }
                  )}/>

              {
                <p className="error_msg">
                  {isSubmitted &&
                    errors.confirmPassword &&
                    `${errors.confirmPassword.message}`
                    }
                </p>
              }
            </div>

              <div className="terms_container_main_div">

            <div className="terms_container">
                <input type="checkbox" name="" id="" {...register("termsandconditionStatus", { required: true })}/>
                <p>I accept the Terms of Service and Privacy Policy.</p>
            </div>
            <p className="error_msg">
                  {isSubmitted &&
                    errors.termsandconditionStatus &&
                    "You must agree to the terms and conditions."}
                </p>
                    </div>

            <Button type="submit"  text="Submit" isLoading={verifyBtnLoading || showPopup}  ></Button>

            <div className="error-msg"></div>
          </form>
          {showPopup && <OtpPop userData={userData} setPopup={setPopup}/> }
        </div>
 
         
      </div>
    </Wrapper>
  );
};

export default Register;

const Wrapper = styled.div`
  .otpcontainer {
    /* display: none; */
  }
  .terms_container{
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px; 
    p{
      margin: 0%;
      padding: 0;
    }
    input{ 
        accent-color: #DB6B97;
        cursor: pointer;
    }
  }
  .terms_container_main_div{
    margin-bottom: 25px;
  }
  .phone-no{
    margin-bottom: 10px;
  }
  .phone_input_field{
    background-color: #f6f6f6;
    border-radius: 6px;
    width: 100%; 
    input{
        border: 0.1px solid #d2d2d2;
        padding: 10px;
        background-color: #f6f6f6;
        width: 100%;
        border-top-right-radius: 8px;
        border-bottom-right-radius: 8px;
      }

  }
  .error_msg {
    color: #ff0000;
    font-size: 12px;
    font-weight: 500;
    margin: 5px;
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
  .password-input {
    position: relative;
  }
  .login-container {
    display: grid;
    grid-template-columns: 60% 40%;
    height: 100%;
    /* position: fixed; */
    top: 0%;
    left: 0%;
    width: 100%;
    height: 100%;
    background: white;
    z-index: 1;
  }
  .right-container-login {
    display: flex;
    align-items: center;
  }
  .firstname,
  .lastname,
  .phono input,
  .confirm-password input,
  .password input,
  .email input {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 20px;
    background-color: #f6f6f6;
    border: 0.1px solid #d2d2d2;
    border-radius: 8px;
    outline: none;
    letter-spacing: normal !important;
  }
  .lastname_container,
  .firstname_container,
  .phono,
  .confirm-password,
  .password,
  .email {
    margin-bottom: 10px;
  }

  .phono div div {
    box-shadow: none;
    background-color: white;
    outline: none;
  }
  .PhoneInputCountry {
    margin-right: 15px;
  }

  .register-center-container h4 {
    font-size: 18px;
    font-weight: 500; 
  }
  
  .signin,
  .submitotp {
    width: 100%;
    padding: 6px 0px;
    background-color: #2d2d2d;
    color: white;
    font-weight: 500;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    margin-top: 15px;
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
  }

  .register-center-container {
    width: 360px;
    margin: auto;
    display: block;
  }
 
  .otp-verify {
    position: absolute;
    font-size: 14px;
    bottom: 0px;
    right: 0px;
    font-weight: 500;
    color: white;
    background-color: #2d2d2d;
    padding: 6px 10px;
    border-radius: 8px;
  }

  .error-msg {
    color: #ff3434;
    font-size: 14px;
    margin-top: 10px;
    text-align: center;
  }

  @media screen and (min-width: 992px) and (max-width: 1199px) {
    .bottom-img img {
      width: 600px;
    }
  }

  @media screen and (min-width: 766px) and (max-width: 991px) {
    .bottom-img img {
      width: 450px;
    }
    .login-center-container {
      padding: 25px;
    }
    .register-center-container {
      padding: 20px;
    }
  }

  @media screen and (max-width: 767px) {
    .login-container {
      display: block;
    }
    .bottom-img img {
      width: 200px !important;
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
      top: 45%;
      left: 50%;
      transform: translate(-50%, -50%);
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
    }
    .register-container {
      gap: 0px;
      justify-content: space-between;
    }
  }
  @media screen and (min-width: 500px) and (max-width: 767px) {
    .bottom-img img {
      width: 300px !important;
    }
  }
`;
