import React from 'react'
import LoaderBtn from '../Atoms/LoaderBtn'
import styled from 'styled-components';

const Button = ({isLoading,text,onClick,disabled,className,type}) => {
  return ( 
    <Wrapper 
    onClick={onClick}
    disabled={isLoading}
    className={className}
    type={type}
    >
        {isLoading ? <LoaderBtn/> : text}
    </Wrapper>
  )
}

export default Button;

const Wrapper =  styled.button`
   width: 100%;
    padding: 6px 0px;
    background-color: #2d2d2d;
    color: white;
    font-weight: 500;
    border: none;
    border-radius: 8px;
    padding: 10px;
    cursor: pointer;
`