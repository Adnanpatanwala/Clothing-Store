import React, { useEffect, useState } from "react";
import { verifyEmail } from "../../../Services/EmailVerify";
import Loader from "../../Common/Auth/Loader";
import { useLocation, useParams } from "react-router-dom";
import styled from "styled-components";

const EmailVerify = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState();

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const name = queryParams.get("name");
  const email = queryParams.get("email");
  const verificationToken = queryParams.get("token");
 
 

  useEffect(() => {
    verifyEmail(name, email, verificationToken, setLoading, setData);
  }, []);

  if (loading && true) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Loader />
      </div>
    );
  }

  return (
    <Wrapper>
      <h1>{data?.statuscode}</h1>

      <h3>
         {data?.msg}
      </h3>
    </Wrapper>
  );
};

export default EmailVerify;

const Wrapper = styled.div`
 
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
height: 100vh;
 

h1 {  
	text-align: center;
	color: #000; 
    margin: 0px;
    font-size: 60px;
    font-weight: 400;
}
  

h3 {
	text-align: center; 
	color: #474747; 
    text-transform: capitalize;
    margin: 0px;
    font-weight: 400;

}
`;
