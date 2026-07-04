import React, { useState } from 'react';
import "../styles/Header.scss";
import { useNavigate } from 'react-router-dom';

import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from 'reactstrap';
import PropTypes from 'prop-types';
import logos from "../assests/logos.avif";
import { GrSearch } from "react-icons/gr";
import { RiAccountCircleLine } from "react-icons/ri";
import { FaRegHeart } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";

function Header(){
   const Navigate = useNavigate();
    return(
        <div className="head-container">
            <div className="nav-bar">
                <div className="logo">
                    <img className="myntra-logo" src={logos}/>
                </div>

           <div className="menu">
  <div className="men dropdown">
      <span onClick={()=>Navigate('./Men')} className="dropbtn">
        MEN
      </span>

    <div className="dropdown-content">
      <div className="dropdown-inner">
      
    <div className="left">
      <div>
        <span>Topwear</span>
       <p onClick={() => Navigate('/tshirts')}>T-Shirts</p>
 <p onClick={() => Navigate("/shirts")}>Shirts</p>
      </div>

      <div>
        <span>Indian & Festive Wear</span>
        <p>Kurtas & Kurta Sets</p>
        <p>Sherwanis</p>
      </div>
    </div>

    <div className="right">
      <div>
        <span>Bottomwear</span>
        <p>Jeans</p>
        <p>Casual Trousers</p>
      </div>

      <div>
        <span>Innerwear & Sleepwear</span>
        <p>Briefs & Trunks</p>
        <p>Boxers</p>
      </div>
    </div>
      </div>
    </div>
  


                        
                    </div>
                     <div className="men dropdown">
   <span onClick={()=>Navigate('./Women')} className="dropbtn">
        WOMEN
      </span>
    <div className="dropdown-content">
      <div className="dropdown-inner">
      
    <div className="left">
      <div>
  <span>Indian & Fusion Wear</span>

  <p onClick={() => Navigate('/kurtis')}>
    Kurtis & Suits
  </p>

  <p>Kurtis, tunic & tops</p>
  <p>Saree</p>
</div>

      <div>
        <span>Footwear</span>
        <p>flats</p>
        <p>Casual shoes</p>
      </div>
    </div>

    <div className="right">
      <div>
        <span>Western Wear</span>
        <p>Dresses</p>
        <p>tops</p>
      </div>

      <div>
        <span>Sports & Active wear</span>
        <p>Clothing</p>
        <p>Footwear</p>
      </div>
    </div>
      </div>
    </div>
  
                    </div>

                    
                     <div className="men dropdown">
    <span onClick={()=>Navigate('./Kids')} className="dropbtn">
        KIDS
      </span>

    <div className="dropdown-content">
      <div className="dropdown-inner">
      
    <div className="left">
      <div>
        <span>bOYS CLOTHING</span>
        <p>T-Shirts</p>
        <p>Shirts</p>
        <p>Shorts</p>
      </div>

      <div>
        <span>Footwear</span>
        <p>Casual shoes</p>
        <p>Flipflops</p>
      </div>
    </div>

    <div className="right">
      <div>
        <span>Girls clothing</span>
        <p>Jeans, Trousers</p>
        <p>Dresses </p>
      </div>

      <div>
        <span>Innerwear & Sleepwear</span>
        <p>Briefs & Trunks</p>
        <p>Boxers</p>
      </div>
    </div>
      </div>
    </div>
  
                    </div>
                    <div className="men dropdown">
    <span className="dropbtn">HOME</span>

    <div className="dropdown-content">
      <div className="dropdown-inner">
      
    <div className="left">
      <div>
        <span>Bed linen & furnishing</span>
        <p>Bed runners</p>
        <p>Bedsheets</p>
        <p>Bedding sets</p>
      </div>

      <div>
        <span>Flooring</span>
        <p>Floor runners</p>
        <p>Carpets</p>
      </div>
    </div>

    <div className="right">
      <div>
        <span>Bath</span>
        <p>Bath towels</p>
        <p>Beach towels</p>
      </div>

      <div>
        <span>lamps & lighting</span>
        <p>Floor lamps</p>
        <p>Ceiling lamps</p>
      </div>
    </div>
      </div>
    </div>
  
                    </div>
                    <div className="men dropdown">
    <span className="dropbtn">BEAUTY</span>

    <div className="dropdown-content">
      <div className="dropdown-inner">
      
    <div className="left">
      <div>
        <span>makeup</span>
        <p>Lipstick</p>
        <p>lip gloss</p>
        <p>lip liner</p>
      </div>

      <div>
        <span>Haircare</span>
        <p>Shampoo</p>
        <p>Conditioner</p>
      </div>
    </div>

    <div className="right">
      <div>
        <span>Skincare,bath & body</span>
        <p>face moisturiser</p>
        <p>Cleanser</p>
      </div>

      <div>
        <span>fragnances</span>
        <p>Perfume</p>
        <p>Deodrant</p>
      </div>
    </div>
      </div>
    </div>
  
                    </div>
                    <div className="men dropdown">
    <span className="dropbtn">GENZ</span>

    <div className="dropdown-content">
      <div className="dropdown-inner">
      
    <div className="left">
      <div>
        <span>Women wwesterrn wear</span>
        <p>Dresses under 599</p>
        <p>tops under 399</p>
        <p>Jeans under 599</p>
      </div>

      <div>
        <span>Mens Casual wear</span>
        <p>Tshirts under 399</p>
        <p>shirts under 599</p>
      </div>
    </div>

    <div className="right">
      <div>
        <span>Women Footwear</span>
        <p>Heals under 599</p>
        <p>flats under499</p>
      </div>

      <div>
        <span>Men Footwear</span>
        <p>Casual shoes under 799</p>
        <p>sports shoe under 699</p>
      </div>
    </div>
      </div>
    </div>
  
                    </div>
                    <div className="men dropdown">
    <span className="dropbtn">STUDIO</span>

    <div className="dropdown-content">
      <div className="dropdown-inner">
      
    <div className="left">
      <div>
        <span>Topwear</span>
        <p>T-Shirts</p>
        <p>Casual Shirts</p>
        <p>Formal Shirts</p>
      </div>

      <div>
        <span>Indian & Festive Wear</span>
        <p>Kurtas & Kurta Sets</p>
        <p>Sherwanis</p>
      </div>
    </div>

    <div className="right">
      <div>
        <span>Bottomwear</span>
        <p>Jeans</p>
        <p>Casual Trousers</p>
      </div>

      <div>
        <span>Innerwear & Sleepwear</span>
        <p>Briefs & Trunks</p>
        <p>Boxers</p>
      </div>
    </div>
      </div>
    </div>
  
                    </div>



                </div>

                <div className="search-bar">
                    <GrSearch className="search-icon"/>
                    <input type="search" className="search"  placeholder="Search for products, brands and more"/>

                </div>

                <div className="icons">
                    <div className="profile dropdown">
  <span className="dropbtn">
    <RiAccountCircleLine />
    <p>Profile</p>
  </span>

  <div className="dropdown-content profile-content">
    <div className="dropdown-inner">
      
      <div className="welcome-box">
        <p className='wel'>Welcome</p>
        <p>To access account and manage orders</p>
           <button 
        onClick={() => Navigate("/Login")}
        className="login-btn"
      >
        LOGIN / SIGNUP
      </button>
      </div>

      <hr />

      <div className="left">
        <p>Orders</p>
        <p>Wishlist</p>
        <p>Gift Cards</p>
        <p>Contact Us</p>
        <p className="insider">
          Myntra Insider <span className="new">New</span>
        </p>
      </div>

      <hr />

      <div className="left">
        <p>Myntra Credit</p>
        <p>Coupons</p>
        <p>Saved Cards</p>
        <p>Saved VPA</p>
        <p>Saved Addresses</p>
      </div>

    </div>
  </div>
</div>
                    <div className="wishlist">
                        <FaRegHeart />
                    </div>
                    <div className="cart" onClick={() => Navigate("/cart")}>
                      <FiShoppingBag /></div>

                </div>

            </div>

        </div>
    )
}
export default Header;