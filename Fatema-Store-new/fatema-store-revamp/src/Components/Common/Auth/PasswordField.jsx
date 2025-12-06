import React, { useState } from 'react'
import { FaRegEye } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa6";


export const PasswordField = ({placeholder,register}) => {

    const [view, setView] = useState({ open: false, type: "password" });

    const onPasswordToggel = (e) => {
        e.preventDefault();
        setView((old)=>{
         return {open:!old.open,type:old.type=="password"?"text":"password"};
        })
     };
  return ( 
    <div className="password-input">

            <input
                type={view.type}
                placeholder={placeholder}
                {...register}
                />
               
              <button className="eye-btn" onMouseDown={(e)=>onPasswordToggel(e)}>
                {view.open ? <FaRegEye /> : <FaRegEyeSlash />}
              </button>
            </div>
  )
}
