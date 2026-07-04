import React from "react";
import '../styles/Footer.scss';
import fs1 from '../assests/foot ss(1).png';
import fs2 from '../assests/foot ss(2).png';
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";
import { ImInstagram } from "react-icons/im";

function Footer(){
  return(
<div className="main-body">
    <div className="body">
        <div className="l">
        <div className="links">
            <div className="online">
                <p className="head">ONLINE SHOPPING</p>
                    <a>men</a><br/>
                    <a>Women</a><br/>
                    <a>KIDS</a><br/>
                    <a>home</a><br/>
                    <a>Beauty</a><br/>
                    <a>GENZ</a><br/>
                    <a>Gift Cards</a><br/>
                    <a>Myntra Insider</a>
            </div>
            <div className="useful">
                 <p className="head">USEFUL LINKS</p>
                   <a>blogs</a><br/>
                    <a>Careee</a><br/>
                    <a>site maps</a><br/>
                    <a>Corporate information</a><br/>
                    <a>whitehat</a><br/>
                    <a>Cleartrip</a><br/>
                    
                    <a>Myntra global</a>
            </div>
        </div>
        <div className="link2">
               <div className="customer">
                <p className="head">Customer Policy</p>
                <a>Contact US</a><br/>
                <a>FAQ</a><br/>
                <a>T&C</a><br/>
                <a>Terms Of Use</a><br/>
                <a>Track order</a><br/>
                <a>Shipping</a><br/>
                <a>Cancellation</a><br/>
                <a>Privacy Policy</a><br/>
                <a>Grievance REdressal</a><br/>
                <a>FSSAI Food Safety</a><br/>
                <a>Connect App</a>
               </div>
        </div>
         <div className="link3">
            <div className="exp">
            <p className="head">Experience Myntra App On Mobile</p>
            </div>
            <div className="im">
            <img src={fs1} className="fs1"/>
            <img src={fs2} className="fs2"/>
            </div>

            <div className="keep">
                <p className="head">
                    KEEP IN TOUCH
                </p>
                 </div>
                <div className="icons">
                    <FaFacebookSquare />
                    <FaTwitter />
                    <FaYoutube />
                    <ImInstagram />

               
            </div>
        </div>
         <div className="link4">
            
        </div>
        </div>
        <div className="popular">
          <p className="head">
            POPULAR SEARCH <span>

            </span>
          </p>
        </div>
    </div>
</div>

  )

}

export default Footer;