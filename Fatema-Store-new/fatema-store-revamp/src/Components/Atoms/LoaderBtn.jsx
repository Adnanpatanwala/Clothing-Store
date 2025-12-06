import React from 'react'
import styled from 'styled-components';

const LoaderBtn = () => {
  return (
    <Wrapper>
    <div className="loader"></div>
     
    </Wrapper>
  )
}

export default LoaderBtn;

const Wrapper = styled.div`
display: flex;
align-items: center;
justify-content: center;
gap: 5px;
.loader {
  border: 4px solid transparent;
  border-right: 4px solid #fff; /* Light grey */
  border-left: 4px solid #fff; /* Light grey */
  border-top: 4px solid #fff; /* Blue */
  border-radius: 50%;
  width: 10px;
  height: 10px;
  animation: spin 1.2s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`