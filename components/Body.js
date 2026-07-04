import React from "react";
import '../styles/Body.scss';
import voucher from '../assests/voucher.jpg';
//carousel images below from c1 to c4
import bc2 from '../assests/fwd.png';
import bc1 from '../assests/h.jpg';
import bc3 from '../assests/uspolo.jpg';
import bc4 from '../assests/hrx.jpg';

import cc1 from '../assests/cc(1).png';
import cc2 from '../assests/cc(2).png';
import cc3 from '../assests/cc(3).png';
import cc4 from '../assests/cc(4).png';
import cc5 from '../assests/cc(5).png';
import cc6 from '../assests/cc(6).png';
import cc7 from '../assests/cc(7).png';
import cc8 from '../assests/cc(8).png';
import cc9 from '../assests/cc(9).png';
import cc10 from '../assests/cc(10).png';
import cc11 from '../assests/cc(11).png';
import cc12 from '../assests/cc(12).png';
import cc13 from '../assests/cc(13).png';
import cc14 from '../assests/cc(14).png';
import cc15 from '../assests/cc(15).png';

import c1 from '../assests/c(1).png';
import c2 from '../assests/c(2).png';
import c3 from '../assests/c(3).png';
import c4 from '../assests/c(4).png';
import c5 from '../assests/c(5).png';
import c6 from '../assests/c(6).png';
import c7 from '../assests/c(7).png';
import c8 from '../assests/c(8).png';
import c9 from '../assests/c(9).png';
import c10 from '../assests/c(10).png';
import c11 from '../assests/c(11).png';
import c12 from '../assests/c(12).png';
import c13 from '../assests/c(13).png';
import c14 from '../assests/c(14).png';
import c15 from '../assests/c(15).png';
import c16 from '../assests/c(16).png';
import c17 from '../assests/c(17).png';
import c18 from '../assests/c(18).png';

import m1 from '../assests/m(1).png';
import m2 from '../assests/m(2).png';
import m3 from '../assests/m(3).png';
import m4 from '../assests/m(4).png';
import m5 from '../assests/m(5).png';
import m6 from '../assests/m(6).png';
import m7 from '../assests/m(7).png';
import m8 from '../assests/m(8).png';
import m9 from '../assests/m(9).png';
import m10 from '../assests/m(10).png';
import m11 from '../assests/m(11).png';
import m12 from '../assests/m(12).png';
import m13 from '../assests/m(13).png';
import m14 from '../assests/m(14).png';
import m15 from '../assests/m(15).png';
import m16 from '../assests/m(16).png';
import m17 from '../assests/m(17).png';
import m18 from '../assests/m(18).png';
import m19 from '../assests/m(19).png';
import m20 from '../assests/m(20).png';
import m21 from '../assests/m(21).png';
import m22 from '../assests/m(22).png';
import m23 from '../assests/m(23).png';
import m24 from '../assests/m(24).png';


import b1 from '../assests/b(1).png';
import b2 from '../assests/b(2).png';
import b3 from '../assests/b(3).png';
import b4 from '../assests/b(4).png';
import b5 from '../assests/b(5).png';
import b6 from '../assests/b(6).png';
import b7 from '../assests/b(7).png';
import b8 from '../assests/b(8).png';
import b9 from '../assests/b(9).png';
import b10 from '../assests/b(10).png';
import b11 from '../assests/b(11).png';
import b12 from '../assests/b(12).png';

import s1 from '../assests/s(1).jpg';
import s2 from '../assests/s(2).jpg';
import s3 from '../assests/s(3).jpg';
import s4 from '../assests/s(4).jpg';
import s5 from '../assests/s(5).jpg';
import s6 from '../assests/s(6).jpg';
import s7 from '../assests/s(7).jpg';
import s8 from '../assests/s(8).jpg';
import s9 from '../assests/s(9).jpg';
import s10 from '../assests/s(10).jpg';
import s11 from '../assests/s(11).jpg';
import s12 from '../assests/s(12).jpg';
import s13 from '../assests/s(13).jpg';
import s14 from '../assests/s(14).jpg';
import s15 from '../assests/s(15).jpg';
import s16 from '../assests/s(16).jpg';
import s17 from '../assests/s(17).jpg';
import s18 from '../assests/s(18).jpg';
import s19 from '../assests/s(19).jpg';
import s20 from '../assests/s(20).jpg';
import s21 from '../assests/s(21).jpg';
import s22 from '../assests/s(22).jpg';
import s23 from '../assests/s(23).jpg';
import s24 from '../assests/s(24).jpg';
import s25 from '../assests/s(25).jpg';
import s26 from '../assests/s(26).jpg';
import s27 from '../assests/s(27).jpg';
import s28 from '../assests/s(28).jpg';
import s29 from '../assests/s(29).jpg';
import s30 from '../assests/s(30).jpg';
import s31 from '../assests/s(31).jpg';
import s32 from '../assests/s(32).jpg';
import s33 from '../assests/s(33).jpg';


function Body(){

    return(
        <div className="body-main">
            <div className="voucher">
                <img className="img" src={voucher}/>
            </div>
            <div id="mainCarousel" className="carousel" data-bs-ride="carousel">

        {/* Indicators */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="3"></button>
        </div>

        {/* Slides */}
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img src={bc1} className="d-block w-100 carousel-img" alt="slide1" />
          </div>

          <div className="carousel-item">
            <img src={bc2} className="d-block w-100 carousel-img" alt="slide2" />
          </div>

          <div className="carousel-item">
            <img src={bc3} className="d-block w-100 carousel-img" alt="slide3" />
          </div>

          <div className="carousel-item">
            <img src={bc4} className="d-block w-100 carousel-img" alt="slide4" />
          </div>

        </div>

        {/* Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button className="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>

            <div className="cards">
                <div className="text">
                    <h2>RISING STAR</h2>
                </div>


                <div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
       <div className="card">
                    <div className="cc1">
                        <img className="cimg1" src={cc1} />
                    </div>
                    <div className="cc2">    
                        <img className="cimg2" src={cc2} />
                    </div>
                    <div className="cc3">
                        <img className="cimg3" src={cc3} />
                    </div>
                    <div className="cc4">
                        <img className="cimg4" src={cc4} />
                    </div>
                    <div className="cc5">
                        <img className="cimg5" src={cc5} />
                    </div>
                 </div>
    </div>
    <div class="carousel-item">
      <div className="card">
                    <div className="cc1">
                        <img className="cimg1" src={cc6} />
                    </div>
                    <div className="cc2">    
                        <img className="cimg2" src={cc7} />
                    </div>
                    <div className="cc3">
                        <img className="cimg3" src={cc8} />
                    </div>
                    <div className="cc4">
                        <img className="cimg4" src={cc9} />
                    </div>
                    <div className="cc5">
                        <img className="cimg5" src={cc10} />
                    </div>
                 </div>
    </div>
    <div class="carousel-item">
       <div className="card">
                    <div className="cc1">
                        <img className="cimg1" src={cc11} />
                    </div>
                    <div className="cc2">    
                        <img className="cimg2" src={cc12} />
                    </div>
                    <div className="cc3">
                        <img className="cimg3" src={cc13} />
                    </div>
                    <div className="cc4">
                        <img className="cimg4" src={cc14} />
                    </div>
                    <div className="cc5">
                        <img className="cimg5" src={cc15} />
                    </div>
                 </div>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
                 
                
            </div>



             <div className="card2">
                 
                <div className="text">
                    <h2>LUXE GRAND REDUCTION DEALS</h2>
                </div>

                  <div id="luxeCarousel" className="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
                <div className="cards1">
                     <div className="c1">
                        <img className="cim1" src={c1} />
                    </div>
                    <div className="c2">    
                        <img className="cim2" src={c2} />
                    </div>
                    <div className="c3">
                        <img className="cim3" src={c3} />
                    </div>
                    <div className="c4">
                        <img className="cim4" src={c4} />
                    </div>
                    <div className="c5">
                        <img className="cim5" src={c5} />
                    </div>
                    <div className="c6">
                        <img className="cim6" src={c6} />
                    </div>
                 </div>

                     
    </div>
    <div class="carousel-item">
      <div className="cards1">
                    <div className="c1">
                        <img className="cim1" src={c7} />
                    </div>
                    <div className="c2">    
                        <img className="cim2" src={c8} />
                    </div>
                    <div className="c3">
                        <img className="cim3" src={c9} />
                    </div>
                    <div className="c4">
                        <img className="cim4" src={c10} />
                    </div>
                    <div className="c5">
                        <img className="cim5" src={c11} />
                    </div>
                     <div className="c6">
                        <img className="cim6" src={c12} />
                    </div>
                 </div>
    </div>
    <div class="carousel-item">
       <div className="cards1">
                    <div className="c1">
                        <img className="cim1" src={c13} />
                    </div>
                    <div className="c2">    
                        <img className="cim2" src={c14} />
                    </div>
                    <div className="c3">
                        <img className="cim3" src={c15} />
                    </div>
                    <div className="c4">
                        <img className="cim4" src={c16} />
                    </div>
                    <div className="c5">
                        <img className="cim5" src={c17} />
                    </div>
                     <div className="c6">
                        <img className="cim6" src={c18} />
                    </div>
                 </div>
    </div>
  </div>
  <button className="carousel-control-prev"
          type="button"
          data-bs-target="#luxeCarousel"
          data-bs-slide="prev">
    <span className="carousel-control-prev-icon"></span>
  </button>

  <button className="carousel-control-next"
          type="button"
          data-bs-target="#luxeCarousel"
          data-bs-slide="next">
    <span className="carousel-control-next-icon"></span>
  </button>
</div>
                </div>



                <div className="card3">
                    <div className="text3">
                        <h2>Medal Worthy Brands To Bag</h2>
                    </div>


<div id="medalCarousel" className="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
                    <div className="cards3">
                         <div className="m1">
                        <img className="mimg1" src={m7} />
                    </div>
                    <div className="m2">    
                        <img className="mimg2" src={m8} />
                    </div>
                    <div className="m3">
                        <img className="mimg3" src={m9} />
                    </div>
                    <div className="m4">
                        <img className="mimg4" src={m10} />
                    </div>
                    <div className="m5">
                        <img className="mimg5" src={m11} />
                    </div>
                    <div className="m6">
                        <img className="mimg6" src={m12} />
                    </div>
                   </div>
                    </div>

                     <div class="carousel-item ">
                    <div className="cards3">
                         <div className="m1">
                        <img className="mimg1" src={m13} />
                    </div>
                    <div className="m2">    
                        <img className="mimg2" src={m14} />
                    </div>
                    <div className="m3">
                        <img className="mimg3" src={m15} />
                    </div>
                    <div className="m4">
                        <img className="mimg4" src={m16} />
                    </div>
                    <div className="m5">
                        <img className="mimg5" src={m17} />
                    </div>
                    <div className="m6">
                        <img className="mimg6" src={m18} />
                    </div>
                   </div>
                    </div>

                     <div class="carousel-item ">
                    <div className="cards3">
                         <div className="m1">
                        <img className="mimg1" src={m19} />
                    </div>
                    <div className="m2">    
                        <img className="mimg2" src={m20} />
                    </div>
                    <div className="m3">
                        <img className="mimg3" src={m21} />
                    </div>
                    <div className="m4">
                        <img className="mimg4" src={m22} />
                    </div>
                    <div className="m5">
                        <img className="mimg5" src={m23} />
                    </div>
                    <div className="m6">
                        <img className="mimg6" src={m24} />
                    </div>
                   </div>
                    </div>
                </div>

                <button className="carousel-control-prev"
          type="button"
          data-bs-target="#medalCarousel"
          data-bs-slide="prev">
    <span className="carousel-control-prev-icon"></span>
  </button>

  <button className="carousel-control-next"
          type="button"
          data-bs-target="#medalCarousel"
          data-bs-slide="next">
    <span className="carousel-control-next-icon"></span>
  </button>
</div>






</div>


 <div className="card4">
                    <div className="text4">
                        <h2>Grand Global Brands</h2>
                    </div>


                    
<div id="medalCarousel" className="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
                    <div className="cards4">
                         <div className="b1">
                        <img className="bimg1" src={m7} />
                    </div>
                    <div className="b2">    
                        <img className="bimg2" src={m8} />
                    </div>
                    <div className="b3">
                        <img className="bimg3" src={m9} />
                    </div>
                    <div className="b4">
                        <img className="bimg4" src={m10} />
                    </div>
                    <div className="b5">
                        <img className="bimg5" src={m11} />
                    </div>
                    <div className="b6">
                        <img className="bimg6" src={m12} />
                    </div>
                   </div>
                    </div>

                     <div class="carousel-item ">
                    <div className="cards4">
                         <div className="b1">
                        <img className="bimg1" src={m13} />
                    </div>
                    <div className="b2">    
                        <img className="bimg2" src={m14} />
                    </div>
                    <div className="b3">
                        <img className="bimg3" src={m15} />
                    </div>
                    <div className="b4">
                        <img className="bimg4" src={m16} />
                    </div>
                    <div className="b5">
                        <img className="bimg5" src={m17} />
                    </div>
                    <div className="b6">
                        <img className="bimg6" src={m18} />
                    </div>
                   </div>
                    </div>
                    </div>
                    <button className="carousel-control-prev"
          type="button"
          data-bs-target="#medalCarousel"
          data-bs-slide="prev">
    <span className="carousel-control-prev-icon"></span>
  </button>

  <button className="carousel-control-next"
          type="button"
          data-bs-target="#medalCarousel"
          data-bs-slide="next">
    <span className="carousel-control-next-icon"></span>
  </button>
</div>






</div>


<div className="shop">
    <div className="row1">
        <div className="imgs">
            <img className="img" src={s1}/>
        </div>
        <div className="imgs">
            <img className="img" src={s2}/>
        </div>
        <div className="imgs">
            <img className="img" src={s3}/>
        </div>
        <div className="imgs">
            <img className="img" src={s4}/>
        </div>
        <div className="imgs">
            <img className="img" src={s5}/>
        </div>
        <div className="imgs">
            <img className="img" src={s6}/>
        </div>
    </div>
    <div className="row2">
         <div className="imgs">
            <img className="img" src={s7}/>
        </div>
        <div className="imgs">
            <img className="img" src={s8}/>
        </div>
        <div className="imgs">
            <img className="img" src={s9}/>
        </div>
        <div className="imgs">
            <img className="img" src={s10}/>
        </div>
        <div className="imgs">
            <img className="img" src={s11}/>
        </div>
        <div className="imgs">
            <img className="img" src={s12}/>
        </div>
    </div>
    <div className="row3">
         <div className="imgs">
            <img className="img" src={s13}/>
        </div>
        <div className="imgs">
            <img className="img" src={s14}/>
        </div>

        <div className="imgs">
            <img className="img" src={s15}/>
        </div>
        <div className="imgs">
            <img className="img" src={s16}/>
        </div>
        <div className="imgs">
            <img className="img" src={s17}/>
        </div>
        <div className="imgs">
            <img className="img" src={s18}/>
        </div>
    </div>
    <div className="row4">
         <div className="imgs">
            <img className="img" src={s19}/>
        </div>
        <div className="imgs">
            <img className="img" src={s20}/>
        </div>
        <div className="imgs">
            <img className="img" src={s21}/>
        </div>
        <div className="imgs">
            <img className="img" src={s22}/>
        </div>
        <div className="imgs">
            <img className="img" src={s23}/>
        </div>
        <div className="imgs">
            <img className="img" src={s24}/>
        </div>

    </div>
    <div className="row5">
          <div className="imgs">
            <img className="img" src={s25}/>
        </div>
        <div className="imgs">
            <img className="img" src={s26}/>
        </div>
        <div className="imgs">
            <img className="img" src={s27}/>
        </div>
        <div className="imgs">
            <img className="img" src={s28}/>
        </div>
        <div className="imgs">
            <img className="img" src={s29}/>
        </div>
        <div className="imgs">
            <img className="img" src={s30}/>
        </div>
    </div>
    <div className="row6">
         <div className="imgs">
            <img className="img" src={s31}/>
        </div>
         <div className="imgs">
            <img className="img" src={s32}/>
        </div>
         <div className="imgs">
            <img className="img" src={s33}/>
        </div>
    </div>

</div>




</div>      
    )
}

export default Body;