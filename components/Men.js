import React, { useState } from "react";
import {
  Carousel,
  CarouselItem,
  CarouselControl,
  CarouselIndicators
} from "reactstrap";
import '../styles/Men.scss';
import M1 from '../assests/M(1).jpg';
import M2 from '../assests/M(2).jpg';
import M3 from '../assests/M(3).jpg';
import M4 from '../assests/M(4).jpg';
import M5 from '../assests/M(5).jpg';

import C1 from '../assests/C(1).jpg';
import C2 from '../assests/C(2).jpg';
import C3 from '../assests/C(3).jpg';
import C4 from '../assests/C(4).jpg';
import C5 from '../assests/C(5).jpg';
import C6 from '../assests/C(6).jpg';
import C7 from '../assests/C(7).jpg';
import C8 from '../assests/C(8).jpg';

import cat1 from '../assests/cat1.jpg';
import cat2 from '../assests/cat2.jpg';
import cat3 from '../assests/cat3.jpg';
import cat4 from '../assests/cat4.jpg';
import cat5 from '../assests/cat5.jpg';
import cat6 from '../assests/cat6.jpg';

import brands1 from '../assests/brands1.jpg';
import brands2 from '../assests/brands2.jpg';
import brands3 from '../assests/brands3.jpg';
import brands4 from '../assests/brands4.jpg';
import brands5 from '../assests/brands5.jpg';

import myn1 from '../assests/myn1.jpg';
import myn2 from '../assests/myn2.jpg';
import myn3 from '../assests/myn3.jpg';
import myn4 from '../assests/myn4.jpg';
import myn5 from '../assests/myn5.jpg';
import myn6 from '../assests/myn6.jpg';

import t1 from '../assests/t(1).jpg';
import t2 from '../assests/t(2).jpg';
import t3 from '../assests/t(3).jpg';
import t4 from '../assests/t(4).jpg';
import t5 from '../assests/t(5).jpg';

import ss1 from '../assests/ss(1).jpg';
import ss2 from '../assests/ss(2).png';
import ss3 from '../assests/ss(3).png';
import ss4 from '../assests/ss(4).png';
import ss5 from '../assests/ss(5).png';

import ft1 from '../assests/ft(1).jpg';
import ft2 from '../assests/ft(2).jpg';
import ft3 from '../assests/ft(3).jpg';
import ft4 from '../assests/ft(4).jpg';
import ft5 from '../assests/ft(5).png';

import wt1 from '../assests/wt (1).jpg';
import wt2 from '../assests/wt (2).jpg';
import wt3 from '../assests/wt (3).png';
import wt4 from '../assests/wt (4).png';
import wt5 from '../assests/wt (5).png';

function Men(){
    return(
        <div className="main-body">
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
                      <img src={M1} className="d-block w-100 carousel-img" alt="slide1" />
                    </div>
          
                    <div className="carousel-item">
                      <img src={M2} className="d-block w-100 carousel-img" alt="slide2" />
                    </div>
          
                    <div className="carousel-item">
                      <img src={M3} className="d-block w-100 carousel-img" alt="slide3" />
                    </div>
          
                    <div className="carousel-item">
                      <img src={M4} className="d-block w-100 carousel-img" alt="slide4" />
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
        <div className="deals">
            <div className="text">
                <h1>
                    Biggest Deals On Top Brands
                </h1>
            </div>
            <div className="cards">
                <div className="c1">
                    <img className="img" src={C1}/>
                    <img className="img" src={C2}/>
                </div>
                <div className="c2">
                      <img className="img" src={C3}/>
                    <img className="img" src={C4}/>
                </div>
                <div className="c3">
                      <img className="img" src={C5}/>
                    <img className="img" src={C6}/>
                </div>
                <div className="c4">
                      <img className="img" src={C7}/>
                    <img className="img" src={C8}/>
                </div>
             </div>
        </div>

        <div className="cate">
            <div className="text">
                <h1>
                    CATEGORIES TO BAG
                </h1>
            </div>
            <div className="cards">
              <div className="c1">
                <img src={cat1} className="imgc" />
              </div>
              <div className="c1">
                <img src={cat2} className="imgc" />
              </div>
              <div className="c1">
                <img src={cat3} className="imgc" />
              </div>
              <div className="c1">
                <img src={cat4} className="imgc" />
              </div>
              <div className="c1">
                <img src={cat5} className="imgc" />
              </div>
              <div className="c1">
                <img src={cat6} className="imgc" />
              </div>
            </div>
        </div>
        
         <div className="brand">
            <div className="text">
                <h1>
             Explore Top Brands
                </h1>
            </div>
            <div className="cards">
              <div className="c1">
                <img src={brands1} className="imgc" />
              </div>
              <div className="c1">
                <img src={brands2} className="imgc" />
              </div>
              <div className="c1">
                <img src={brands3} className="imgc" />
              </div>
              <div className="c1">
                <img src={brands4} className="imgc" />
              </div>
              <div className="c1">
                <img src={brands5} className="imgc" />
              </div>
              
            </div>
            </div>

             <div className="luxe">
            <div className="text">
                <h1>
             MYNTRA LUXE
                </h1>
            </div>
            <div className="cards">
              <div className="c1">
                <img src={myn1} className="imgc" />
              </div>
              <div className="c1">
                <img src={myn2} className="imgc" />
              </div>
              <div className="c1">
                <img src={myn3} className="imgc" />
              </div>
              <div className="c1">
                <img src={myn4} className="imgc" />
              </div>
              <div className="c1">
                <img src={myn5} className="imgc" />
              </div>
               <div className="c1">
                <img src={myn6} className="imgc" />
              </div>
              
            </div>
            </div>

            
             <div className="trad">
            <div className="text">
                <h1>
             TRENDING IN INDIA WEAR
                </h1>
            </div>
            <div className="cards">
              <div className="c1">
                <img src={t1} className="imgc" />
              </div>
              <div className="c1">
                <img src={t2} className="imgc" />
              </div>
              <div className="c1">
                <img src={t3} className="imgc" />
              </div>
              <div className="c1">
                <img src={t4} className="imgc" />
              </div>
              <div className="c1">
                <img src={t5} className="imgc" />
              </div>
            
              
            </div>
            </div>

             <div className="sports">
            <div className="text">
                <h1>
             TRENDING IN SPORTS WEAR
                </h1>
            </div>
            <div className="cards">
              <div className="c1">
                <img src={ss1} className="imgc" />
              </div>
              <div className="c1">
                <img src={ss2} className="imgc" />
              </div>
              <div className="c1">
                <img src={ss3} className="imgc" />
              </div>
              <div className="c1">
                <img src={ss4} className="imgc" />
              </div>
              <div className="c1">
                <img src={ss5} className="imgc" />
              </div>
            
              
            </div>
            </div>


              <div className="footwear">
            <div className="text">
                <h1>
             TRENDING IN FOOTWEAR
                </h1>
            </div>
            <div className="cards">
              <div className="c1">
                <img src={ft1} className="imgc" />
              </div>
              <div className="c1">
                <img src={ft2} className="imgc" />
              </div>
              <div className="c1">
                <img src={ft3} className="imgc" />
              </div>
              <div className="c1">
                <img src={ft4} className="imgc" />
              </div>
              <div className="c1">
                <img src={ft5} className="imgc" />
              </div>
            
              
            </div>
            </div>

             <div className="watches">
            <div className="text">
                <h1>
             TRENDING IN WATCHES
                </h1>
            </div>
            <div className="cards">
              <div className="c1">
                <img src={wt1} className="imgc" />
              </div>
              <div className="c1">
                <img src={wt2} className="imgc" />
              </div>
              <div className="c1">
                <img src={wt3} className="imgc" />
              </div>
              <div className="c1">
                <img src={wt4} className="imgc" />
              </div>
              <div className="c1">
                <img src={wt5} className="imgc" />
              </div>
            
              
            </div>
            </div>
        </div>
    )
}
export default Men;