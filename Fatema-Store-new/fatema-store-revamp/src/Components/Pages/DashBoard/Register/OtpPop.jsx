import React, { useState } from "react";
import OTPInput from "react-otp-input";
import styled from "styled-components";
import Button from "../../../Molecules/Button";
import { useNavigate } from "react-router-dom"; 
import { useForm } from "react-hook-form";
import { verifyOTP } from "../../../../Services/authServices";

const OtpPop = ({setPopup,userData}) => { 
    const [isLoading,setIsLoading] = useState(false);
    const navigate = useNavigate();
   
  
    const  handleVerifyOtp = async(data) =>{ 
     await verifyOTP(data,userData,setPopup,setIsLoading,navigate);
    }


    const {
      register,
      handleSubmit,
      setValue,
      watch,
      formState:{errors,isSubmitted}

    } = useForm({defaultValues:{otp:""}});

    const otp = watch("otp");


  return (
    <Wrapper>
      <form className="otp_main_contaienr" onSubmit={handleSubmit(handleVerifyOtp)}
       onKeyDown={(e) => {
        if (e.key === "Enter") e.preventDefault();
      }}
      noValidate
      >
        <h2>Verify your Number</h2>
        <p>
          A Verification Code has been sent on your mobile 
          <br />
          <b>{userData.phone}</b>
        </p>
        <OTPInput
        {...register("otp",{required:"Otp is required",minLength:{value:4,message:"Otp must be 4 digits"}})}
          value={otp}
          onChange={(otp)=>setValue("otp",otp)}
          numInputs={6}
          renderSeparator={<span> </span>}
          containerStyle={{display:"flex",justifyContent:"center"}}
          renderInput={(props) => <input {...props} className="opt_input" />}
        />

        <div className="error_msg">
        {isSubmitted && errors.otp && errors?.otp?.message }
        </div>

        <div className="opt_resent_contaienr">
            <button onClick={()=>setPopup(false)}>Edit Number</button>
            <button>Resent Otp in 00:30</button>
        </div>

        <Button text="Verify" type="submit" isLoading={isLoading}   />
      </form>
    </Wrapper>
  );
};

export default OtpPop;

const Wrapper = styled.div`
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
  background-color: rgb(0, 0, 0, 0.6);

  .otp_main_contaienr {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%,-50%);
    margin: auto;
    display: inline-block;
    background-color: white;
    width: 350px;
    padding: 15px;
    border-radius: 15px;
    text-align: center;
    h2{
        margin: 10px 0px;
        font-weight :400;
    }
    p{
        font-size: 14px;

    }
  }
  .opt_input{
    width: 35px !important;
    height: 32px !important;
    margin-right: 10px;
    border-radius: 8px;
    border: 1px solid #8a8a8a; 
    font-size: 16px;
    margin-bottom: 20px;

  }
  .opt_resent_contaienr{
    display: flex;
    justify-content: space-between;
    margin-bottom: 15px;
    button{
        background : none;
        border: none;
        outline: none;
        font-weight: 500;
        font-size: 12px;
    }
  }
`;
