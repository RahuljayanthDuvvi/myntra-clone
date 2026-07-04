import React, {useState} from "react";
import "../styles/login.scss";
import login from '../assests/login.png';
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

function Login(){
const [name, setName] = useState("");
const [email, setEmail] = useState("");
 const [checked, setChecked] = useState(false);
 const [mobile, setMobile] = useState("");
 const [otpshow, setShow] = useState(false);
 const [genotp, setgenotp] = useState("");
 const [userotp, setuserotp] = useState("");
 const [mobilehide, sethide] = useState(true);
 const [verifyotp, setverifyotp] = useState(false);


 const navigate = useNavigate();
const location = useLocation();

// where user came from
const from = location.state?.from || "/";


 function mobnum(e){
    const value = e.target.value.replace(/[^0-9]/g, "");
    setMobile(value);
 }

 
     function visibleinput(e){
    e.preventDefault();   // stops page refresh
    setShow(true);
 }
   function verifybutton(e){
    e.preventDefault();   // stops page refresh
    setverifyotp(true);
 }

 function hideinput(){
       // stops page refresh
    sethide(false);
 }

 
function generate(e){
    e.preventDefault();
if(!name || !email || mobile.length !== 10){
   alert("Fill all details properly");
    return;
   }
    visibleinput(e);
    hideinput();
    verifybutton(e);

    axios.post("http://localhost:5000/api/send-otp",{
      name: name, email: email,
        mobile: mobile,
  
    });
}


function verifyOTP(e){
  e.preventDefault();

  axios.post("http://localhost:5000/api/verify-otp", {
    mobile: mobile.trim(),
    otp: userotp.trim()
  }).then((res) => {

    if(res.data.status === "success"){
      sessionStorage.setItem("token", res.data.token);
sessionStorage.setItem(
  "user",
  JSON.stringify(res.data.user)
);
      alert("Login successful");
      navigate(from);
    } else {
      alert("Invalid OTP"); //  ADD THIS
    }

  }).catch(() => {
    alert("Server error");
  });
}


 return(
    <div className="body">
        <div className="box">

            <div className="img">
                <img src={login} className="image" alt=""/>
            </div>

            <div className="login">
                <h5>Login or Signup</h5>

                <form>

                  <input  type="text"  placeholder="Enter Name" value={name}
                   onChange={(e)=>setName(e.target.value)}/><br/>

                  <input type="email"  placeholder="Enter Email" value={email}
                    onChange={(e)=>setEmail(e.target.value)}/><br/>
                {mobilehide ? <input type="tel" maxLength="10" className="mobile"  value={mobile} onChange={mobnum} placeholder="mobile number" /> : null}
                {mobile.length === 10 ? <p style={{color: "green"}}></p>
  : <p style={{color: "red"}}>Invalid number</p>
}
                <br/>

                {otpshow ? <input type="text" minLength="4" className="otp" value={userotp} maxLength="6"  placeholder="Enter OTP"   onChange={(e)=>setuserotp(e.target.value)} /> : null}
                

                <br/>

                <input
                 type="checkbox" className="check" onChange={(e)=>setChecked(e.target.checked)}
                /> BY continuing

                <br/>

                <button
                 className="submit"
                 onClick={generate} 
                 
                 disabled={!checked}
                >
                Submit
                </button>
                {verifyotp && (
  <button onClick={verifyOTP}>
    Verify OTP
  </button>
)}

                </form>

            </div>
        </div>
    </div>
 )
}

export default Login;