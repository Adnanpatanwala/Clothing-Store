import React, { useEffect, useState } from "react";
import Logo from "../../../Assets/Images/Logo.svg";
import User from "../../../Assets/Images/usericon.svg";
import Seatchbtn from "../../../Assets/Images/Search.svg";
import WishList from "../../../Assets/Images/WishButton.svg";
import CartBtn from "../../../Assets/Images/Cartbtn.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { CiMenuFries } from "react-icons/ci";
import { MdOutlineClose } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa6";
import { FaCaretUp } from "react-icons/fa";
import styled from "styled-components";
import { useSelector } from "react-redux";  
import { FaUser } from "react-icons/fa";
import { GoSignOut } from "react-icons/go";
import { IoMdHelp } from "react-icons/io";
import { FiUser } from "react-icons/fi";
import { logout } from "../../../Services/authServices";





const NavBar = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [userProfile,setUserProfile] = useState(false);
  let accessToken = useSelector((state) => state.Auth.accessToken);
  let refreshToken = useSelector((state) => state.Auth.refreshToken);
const navigate = useNavigate();
  const user = useSelector((state) => state.Auth.name);

  return (
    <Wrapper>
      <nav className="navbar">
        <div className="logo">
          <NavLink to="/" className="logo-inside">
            Store
          </NavLink>
          <div className="circle-logo"></div>
        </div>

        <div className="links">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/public/shop">Shop</NavLink>
          </li>
          <li>
            <NavLink to="/public/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/public/contact">Contact</NavLink>
          </li>
        </div>

        <div className="right-corner">
          <div className="cart-btn">
            <NavLink to="/public/cart">
              <img src={CartBtn} alt="" />
            </NavLink>
            <div className={0 < 1 ? "cart-none" : "cart-count"}>0</div>
          </div>
          <div className="wishlist-btn">
            <NavLink to="/wishlist">
              <img src={WishList} alt="" />
            </NavLink>
            {0 > 0 && <div className="wishlist-count">0</div>}
          </div>
          <div className="mobile-login-div">
            <button className="mobile-login">
              <FaUserCircle />
            </button>
          </div>
          <div className="hamburger">
            <button onClick={() => setOpenSidebar(true)}>
              <CiMenuFries />
            </button>
          </div>

          {accessToken || refreshToken ? (
            // <button className='user-login' >
            //       <p>{user}</p>
            //       <FaCircleUser/>

            // </button>
            <div class="menu-toggle">
              <div className="profile">
                <button className="img-box" onClick={()=>setUserProfile(!userProfile)}>
                    <FaUser/>
                </button> 
              </div>
              <div className={userProfile?`menu active`:"menu"}>
                <ul>
                  <li>
                    <a href="#"> 
                        <FiUser/>
                      &nbsp;
                      Profile
                    </a>
                  </li>
                   
                  
                  <li>
                    <a href="#">
                     < IoMdHelp/>
                        &nbsp;
                        Help
                    </a>
                  </li>
                  <li>
                    <button onClick={()=>logout(navigate)}>
                    <GoSignOut/>
                      &nbsp;
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="login">
              <NavLink to="/auth/login">
                <img src={User} alt="" className="login-img" />
                <p className="logintxt">Login/Register</p>
              </NavLink>
            </div>
          )}
        </div>
      </nav>

      {openSidebar && (
        <nav className="sidebar">
          <div className="sidebar-header">
            <div className="logo"> 
              <NavLink to="/" className="logo-inside">
                Fatema's store
              </NavLink>
            </div>
            <button
              className="close-sidebar"
              onClick={() => setOpenSidebar(false)}
            >
              <MdOutlineClose />
              close
            </button>
          </div>

          <div className="links">
            <li>
              <NavLink to="/" onClick={() => setOpenSidebar(false)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/public/shop" onClick={() => setOpenSidebar(false)}>
                Shop
              </NavLink>
            </li>
            <li>
              <NavLink to="/public/about" onClick={() => setOpenSidebar(false)}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/public/contact"
                onClick={() => setOpenSidebar(false)}
              >
                Contact
              </NavLink>
            </li>
          </div>
        </nav>
      )}
    </Wrapper>
  );
};

export default NavBar;

const Wrapper = styled.div`
  position: sticky;
  left: 0px;
  top: 0px;
  background-color: white;
  z-index: 5;

  .menu-toggle {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  

  /* profile menu */

  .profile { 
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    text-align: end;
  }

  .profile h3 {
    text-align: end; 
    margin: 0;
    font-weight: 400;
    font-size: 14px;
}

.profile p { 
    margin: 0;
    font-size: 12px;
    opacity: 0.6;

  }
  .profile .img-box{
    background: none;
    border:none;
    outline:0px;
  }
  .profile .img-box svg{
  font-size: 20px;
  color: #db6b97;
  font-weight: 500;
  }

  

  /* menu (the right one) */

  .menu {
    position: absolute;
    top: calc(100% + 5px);
    right: 35px;
    width: 200px;
    min-height: 100px;
    background: #f8f8f8;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    opacity: 0;
    transform: translateY(-10px);
    visibility: hidden;
    transition: 300ms;
}

.menu::before {
    content: ""; 
    position: absolute;
    top: -11px;
    right: 14px;
    width: 20px;
    height: 20px;  
    background-color: #f8f8f8;
    transform: rotate(45deg);
    z-index: -1;
  }

  .menu.active {
    opacity: 1;
    transform: translateY(0);
    visibility: visible; 
    z-index: 1;
  }

  /* menu links */

  .menu ul {
    position: relative;
    display: flex;
    flex-direction: column;
    z-index: 10; 
    padding:0px;
  }

  .menu ul li {
    list-style: none;
  }

  .menu ul li:hover {
    background: #eee;
  }

  .menu ul li > * {
    text-decoration: none;
    color: #000;
    display: flex;
    align-items: center;
    padding: 15px 20px;
    gap: 6px;
    width: 100%;
    border: none;
    outline: none;
    background: none;
    box-sizing: border-box;
  }

  .menu ul li button{
    font-size: 16px;
  }
  .menu ul li button svg{
      font-size : 19px;
  }

  .menu ul li  > svg {
    font-size : 19px;
  }

  .navbar {
    position: relative;
  }

  .login-img {
    width: 20px;
  }

  .account-container {
    position: relative;
  }
  .account-container-content > * {
    display: block;
    text-decoration: none;
    font-size: 14px;
    color: #212529;
    font-weight: 500;
    border-bottom: 1px solid #ccc;
    padding: 5px 0px;
  }
  .account-container-content > *:hover {
    padding-left: 10px;
    color: #db6b97;
    font-weight: 600;
  }
  .account-container-content > :last-child {
    color: #ff0404;
  }
  .account-container-content {
    position: absolute;
    top: 150%;
    left: 0px;
    min-width: 120%;
    background-color: white;
    box-shadow: 0px 0px 2px #212529;
    border-radius: 8px;
    padding: 8px 12px;
    transition: 0ms.5s;
    animation: account 0.2s linear;
  }
  @keyframes account {
    0% {
      top: 90%;
    }
    100% {
      top: 150%;
    }
  }

  .logo-inside {
    background-color: #db6b97;
    text-decoration: none;
    color: white;
    font-size: 25px;
    font-weight: 500;
    font-family: "Cedarville Cursive", cursive;
    font-style: normal;
    border: 1px solid #db6b97;
    border-radius: 15px;
    border-bottom-right-radius: 30px;
    border-bottom-left-radius: 30px;
    padding: 0px 30px;
    outline: none;
    position: relative;
  }
  .logo-inside::before,
  .logo-inside::after {
    content: "";
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    top: 10px;
    left: 10px;
    background-color: white;
  }
  .logo-inside::after {
    left: auto;
    right: 10px !important;
  }
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 50px;
    box-shadow: 0px 0px 2px gray;
    position: relative;
  }
  .links {
    position: absolute;
    display: flex;
    gap: 40px;
    left: 50%;
    transform: translateX(-50%);
  }
  .links li {
    list-style: none;
  }
  .links li > * {
    text-decoration: none;
    color: #212529;
  }
  .links li > *.active {
    font-weight: 600;
    border-bottom: 2px solid #db6b97;
    padding-bottom: 2px;
  }
  .right-corner {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .login > * {
    font-size: 15px;
    color: #db6b97;
    text-align: center;
    display: flex;
    align-items: center;
    gap: 5px;
    text-decoration: none;
    font-weight: 600;
  }
  .wishlist-btn button,
  .search-btn button {
    background: none;
    border: none;
  }
  .search-btn button,
  .cart-btn a,
  .wishlist-btn a,
  .login a {
    display: flex;
  }
  .cart-btn,
  .wishlist-btn {
    position: relative;
  }
  .cart-count,
  .wishlist-count {
    position: absolute;
    top: -10px;
    right: -10px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: #212529;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
  }
  .cart-none {
    display: none;
  }

  .sidebar {
    position: fixed;
    top: 0px;
    left: 0px;
    background-color: white;
    width: 100%;
    height: 100%;
    z-index: 2;

    .sidebar-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 15px;
    }
    .links {
      display: block;
      text-align: center;
      margin-top: 100px;
    }
    .close-sidebar {
      font-size: 14px;
      color: white;
      display: flex;
      align-items: center;
      gap: 3px;
      position: relative;
      padding: 5px 10px;
      background-color: #db6b97;
      border-radius: 30px;
      border: none;
    }
    .links li > * {
      padding: 8px 20px;
      display: inline-block;
      font-size: 20px;
      color: #212529;
      margin: 5px 0px;
    }
    .active {
      /* background-color: #DB6B97; */
      border-radius: 50px;
      color: #212529;
      border-radius: 0px;
      border-bottom: 2px solid #db6b97;
      padding-bottom: 2px;
      font-weight: 600;
    }
  }

  .hamburger {
    display: none;
  }

  .mobile-login {
    color: #db6b97;
  }
  .mobile-login-div {
    display: none !important;
  }

  .user-login {
    font-size: 16px;
    font-weight: 400;
    text-transform: capitalize;
    color: white;
    padding: 0px 10px;
    display: flex;
    gap: 5px;
    align-items: center;
    border-radius: 15px;
    background-color: #212529;
    p {
      margin: 0px;
    }
  }
  .hamburger button {
    font-size: 24px;
    color: #db6b97;
    display: flex;
    align-items: center;
    background: none;
    border: none;
  }

  .user-login-mobile {
    display: none;
  }

  @media screen and (min-width: 767px) and (max-width: 991px) {
    .login {
      /* display: none; */
    }
    .links {
      gap: 25px;
    }
    .navbar {
      padding: 15px 25px;
    }
    .right-corner > * {
      display: flex;
      align-items: center;
    }
    .logo-inside {
      padding: 5px 25px;
      font-size: 14px;
    }
    .links {
      display: none;
    }
    .login > * {
      font-size: 12px;
    }
    .logo-inside::before,
    .logo-inside::after {
      width: 7px;
      height: 7px;
    }
  }

  @media screen and (max-width: 767px) {
    .hamburger {
      display: block;
    }
    .links {
      display: none;
    }

    .logintxt {
      display: none;
    }
    .user-login-mobile {
      display: flex;
      img {
        width: 20px;
        height: 20px;
      }
    }
    .navbar {
      padding: 5px 10px;
    }
    .logo {
      /* width: 70px; */
      margin: 10px;
    }
    .logo-inside {
      font-size: 18px;
      border: 1px solid #db6b97;
      border-radius: 10px;
      padding: 0px 10px;
    }
    .logo img {
      width: 100%;
      display: block;
      margin: auto;
    }
    .right-corner {
      gap: 20px;
    }

    .mobile-login > * {
      width: 22px;
      height: 22px;
    }
    .cart-btn,
    .wishlist-btn {
      display: none;
    }
    .mobile-login {
      display: block;
    }
    .logo-inside::after,
    .logo-inside::before {
      display: none;
    }
    .logo-inside {
      background: none;
      color: #db6b97;
    }
    .user-login {
      display: none;
    }
  }
`;
