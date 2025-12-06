import React from 'react'
import styled from 'styled-components';

const Loader = () => {
  return (
    <Wrapper>
        <div className="loader_big"></div>
        <p>Loading</p>
    </Wrapper>
  )
}

export default Loader;

const Wrapper = styled.div`
 
align-items: center;
gap: 10px;
width: 90px;
margin: auto;

.loader_big{
    margin: auto;
    border: 6px solid #f3f3f3; 
    border-top: 6px solid #2d2d2d; 
    border-left: 6px solid #2d2d2d;  
    border-radius: 50%;
    width: 25px;
    height: 25px;
    animation: spin 1.2s linear infinite;
}
p{
    font-size: 20px;
    font-weight: 600;
    text-transform: uppercase;
}


@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`