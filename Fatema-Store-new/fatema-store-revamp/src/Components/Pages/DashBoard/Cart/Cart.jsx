import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import { FaArrowRight } from "react-icons/fa";
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { FaArrowLeft } from "react-icons/fa";
import PriceContainer from './PriceContainer';
import CartItem from './CartItem'; 

const Cart = () => {
    const cart = [];
    const navigate = useNavigate();
    const totalItems = 100;
    const totalAmount = 999;

  return ( 
    <Wrapper className='global-container'>
    <div className="cart-container">
        <div className="leftside-cart">
            <div className="header-cart">
            <button onClick={()=>navigate(-1)}><FaArrowLeft /></button>
            <h2>ORDER SUMMARY</h2>
            <li>{totalItems} Items</li>
            </div>
            
            <div className="listOfitems">
                {
                //   cart.length>=0 &&  cart.map((item,index)=><CartItem key={item.id} item={item}/>)
            }  
            <CartItem/>
            <CartItem/>
            <CartItem/>
            </div>


        </div>
        <div className="rightside-cart">
        <div className="delivery-alert">
            <h3>Yay! No Delivery Charge on this order.</h3>
        </div>


                <div className="coupon">
                <h5>Have a Coupon?</h5>
                <div className="coupon-input">
                <input type="text" placeholder='Enter Coupon Code' />
                <button>Apply</button>
                </div>
            </div>


            <PriceContainer totalAmount={totalAmount} totalItems={totalItems}/>
            <div>
        <Link to="/cart/ordersummary" className="order-btn">Continue <FaArrowRight /></Link>
    </div>
        </div>
    </div>
</Wrapper>
  )
}

export default Cart;

const Wrapper  = styled.div`

 
 
.cart-container{
    display: grid;
    grid-template-columns: 1fr 1fr;
    margin-top: 30px;
}
.header-cart{
    display: flex;
    align-items: center;
    gap: 30px;
    padding-bottom: 10px;
    h2{
        font-size: 20px;
        font-weight: 600;
    }
    li{
        color: #DB6B97;
    }
    button{
        font-size: 20px; 
        display: flex;
        align-items: center;
        border: none;
        background: white;
    }
}
.order-btn {
    color: white;
    width: 100%;
    background-color: #2D2D2D;
    align-items: center;
    display: flex;
    justify-content: center;
    font-weight: 400;
    border-radius: 8px;
    padding: 6px 0px;
    gap: 10px;
    font-size: 16px;
    text-decoration: none;
}
.listOfitems{
    height: calc(100vh - 165px);
    overflow-y: auto;
}
.rightside-cart{
    padding: 0px 50px;
}
.coupon{
    margin: 20px 0px;
    h5{
        font-size: 15px;
        font-weight: 300;
        margin-bottom: 10px;
    }
    input{
        background-color: #F6F6F6;
        border-radius: 8px;
        width: 100%;
        border: none;
        outline: none; 
        padding: 10px 50px 10px 20px;
        box-sizing: border-box;
    }
    .coupon-input{
        position: relative;
    }
    button{
        position: absolute;
        right: 10px;
        bottom: 6px;
        background-color: white;
        border:1px solid #ccc;
        padding: 3px 5px;
        cursor: pointer;
    }
}
.delivery-alert{
    padding: 10px;
    background-color: #F6F6F6;
    margin-bottom: 30px;
}
.delivery-alert h3{
    font-weight: 500;
    text-align: center;
}

.empty-cart{
    color: white;
    height: calc(100vh - 90.55px);
    display: flex;
    flex-direction: column;
    justify-content: center;

    h2{
        color: #2D2D2D;
        font-weight: 400;
        font-size: 25px;
        text-align: center;
    }
    .empty-btn{  
        margin-top: 20px; 
        text-decoration: none;
        text-transform: capitalize;
        background-color: #DB6B97;
        color: white;
        padding: 10px 20px;
        border-radius: 20px;
    }
    .empyt-btn-container{
        display: flex;
        justify-content: center;
    }
}

@media screen and (min-width:766px) and (max-width:991px){
    .items-container{
        gap: 15px;
    }
    .leftside-item{
        width: 100%;
    }
}


@media screen and (max-width:767px){
    .cart-container{
        display: block;
        margin-top: 15px;
    } 
    
    .header-cart h2{
        font-size: 15px;
    }
    .header-cart {
        gap: 10px;  
    }
    .header-cart button {
        font-size: 15px;
    }
    .header-cart li{
        font-size: 14px;
    }
    .rightside-cart{
        padding: 0px;
    }
    .delivery-alert{
        margin-bottom: 10px;
    }
    .delivery-alert h3{
        font-size: 14px;
    }
    .coupon{
        margin: 8px 0px;
    }
    .coupon h5{
        font-size: 12px;
    }
    .coupon input{
        padding: 5px 50px 5px 20px;
        font-size: 12px;
    }
    .coupon button{
        font-size: 12px;
    }
    .listOfitems{
        height: 300px;
    }
   
}



`