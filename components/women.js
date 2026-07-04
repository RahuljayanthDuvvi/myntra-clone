import React from "react";
import '../styles/women.scss';
import wc1 from '../assests/wc(1).jpg';
import wc2 from '../assests/wc(2).jpg';
import wc3 from '../assests/wc(3).jpg';
import wc4 from '../assests/wc(4).jpg';
import wc5 from '../assests/wc(5).jpg';
import wc6 from '../assests/wc(6).jpg';
import wc7 from '../assests/wc(7).jpg';
import wc8 from '../assests/wc(8).jpg';
import wc9 from '../assests/wc(9).jpg';
import wc10 from '../assests/wc(10).jpg';

import big1 from '../assests/big(1).jpg';
import big2 from '../assests/big(2).jpg';
import big3 from '../assests/big(3).jpg';
import big4 from '../assests/big(4).jpg';
import big5 from '../assests/big(5).jpg';
import big6 from '../assests/big(6).jpg';
import big7 from '../assests/big(7).jpg';
import big8 from '../assests/big(8).jpg';
import big9 from '../assests/big(9).jpg';
import big10 from '../assests/big(10).jpg';

import wcate1 from '../assests/wcate(1).jpg';
import wcate2 from '../assests/wcate(2).jpg';
import wcate3 from '../assests/wcate(3).jpg';
import wcate4 from '../assests/wcate(4).jpg';
import wcate5 from '../assests/wcate(5).jpg';
import wcate6 from '../assests/wcate(6).jpg';

import bc1 from '../assests/bc(1).jpg';
import bc2 from '../assests/bc(2).jpg';
import bc3 from '../assests/bc(3).jpg';
import bc4 from '../assests/bc(4).jpg';
import bc5 from '../assests/bc(5).jpg';

import ww1 from '../assests/ww(1).jpg';
import ww2 from '../assests/ww(2).jpg';
import ww3 from '../assests/ww(3).jpg';
import ww4 from '../assests/ww(4).jpg';
import ww5 from '../assests/ww(5).jpg';

import wfw1 from '../assests/wfw(1).jpg';
import wfw2 from '../assests/wfw(2).jpg';
import wfw3 from '../assests/wfw(3).jpg';
import wfw4 from '../assests/wfw(4).jpg';
import wfw5 from '../assests/wfw(5).jpg';

import tw1 from '../assests/tw(1).jpg';
import tw2 from '../assests/tw(2).jpg';
import tw3 from '../assests/tw(3).jpg';
import tw4 from '../assests/tw(4).jpg';
import tw5 from '../assests/tw(5).jpg';

import sw1 from '../assests/sw(1).png';
import sw2 from '../assests/sw(2).png';
import sw3 from '../assests/sw(3).jpg';
import sw4 from '../assests/sw(4).jpg';
import sw5 from '../assests/sw(5).jpg';

import wac1 from '../assests/wac(1).png';
import wac2 from '../assests/wac(2).png';
import wac3 from '../assests/wac(3).png';
import wac4 from '../assests/wac(4).png';
import wac5 from '../assests/wac(5).jpg';

function Women(){
    return(
        <div className="mainbody">
           <div id="mainCarousel" className="carousel" data-bs-ride="carousel">
          
                  {/* Indicators */}
                  <div className="carousel-indicators">
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="2"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="3"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="4"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="5"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="6"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="7"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="8"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="9"></button>
                    <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="10"></button>

                  </div>
          
                  {/* Slides */}
                  <div className="carousel-inner">
          
                    <div className="carousel-item active">
                      <img src={wc1} className="d-block w-100 carousel-img" alt="slide1" />
                    </div>
          
                    <div className="carousel-item">
                      <img src={wc2} className="d-block w-100 carousel-img" alt="slide2" />
                    </div>
          
                    <div className="carousel-item">
                      <img src={wc3} className="d-block w-100 carousel-img" alt="slide3" />
                    </div>
          
                    <div className="carousel-item">
                      <img src={wc4} className="d-block w-100 carousel-img" alt="slide4" />
                    </div>

                    <div className="carousel-item">
                      <img src={wc5} className="d-block w-100 carousel-img" alt="slide4" />
                    </div>

                    <div className="carousel-item">
                      <img src={wc6} className="d-block w-100 carousel-img" alt="slide4" />
                    </div>

                    <div className="carousel-item">
                      <img src={wc7} className="d-block w-100 carousel-img" alt="slide4" />
                    </div>

                    <div className="carousel-item">
                      <img src={wc8} className="d-block w-100 carousel-img" alt="slide4" />
                    </div>

                    <div className="carousel-item">
                      <img src={wc9} className="d-block w-100 carousel-img" alt="slide4" />
                    </div>

                    <div className="carousel-item">
                      <img src={wc10} className="d-block w-100 carousel-img" alt="slide4" />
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
                            <img className="img" src={big1}/>
                            <img className="img" src={big2}/>
                        </div>
                        <div className="c2">
                              <img className="img" src={big3}/>
                            <img className="img" src={big4}/>
                        </div>
                        <div className="c3">
                              <img className="img" src={big5}/>
                            <img className="img" src={big6}/>
                        </div>
                        <div className="c4">
                              <img className="img" src={big7}/>
                            <img className="img" src={big8}/>
                        </div>
                         <div className="c5">
                              <img className="img" src={big9}/>
                            <img className="img" src={big10}/>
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
                                <img src={wcate1} className="imgc" />
                              </div>
                              <div className="c1">
                                <img src={wcate2} className="imgc" />
                              </div>
                              <div className="c1">
                                <img src={wcate3} className="imgc" />
                              </div>
                              <div className="c1">
                                <img src={wcate4} className="imgc" />
                              </div>
                              <div className="c1">
                                <img src={wcate5} className="imgc" />
                              </div>
                              <div className="c1">
                                <img src={wcate6} className="imgc" />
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
                                        <img src={bc1} className="imgc" />
                                      </div>
                                      <div className="c1">
                                        <img src={bc2} className="imgc" />
                                      </div>
                                      <div className="c1">
                                        <img src={bc3} className="imgc" />
                                      </div>
                                      <div className="c1">
                                        <img src={bc4} className="imgc" />
                                      </div>
                                      <div className="c1">
                                        <img src={bc5} className="imgc" />
                                      </div>
                                      
                                    </div>
                         </div>


                           <div className="west">
                                     <div className="text">
                                         <h1>
                                      TRENDING IN WESTERN WEAR
                                         </h1>
                                     </div>
                                     <div className="cards">
                                       <div className="c1">
                                         <img src={ww1} className="imgc" />
                                       </div>
                                       <div className="c1">
                                         <img src={ww2} className="imgc" />
                                       </div>
                                       <div className="c1">
                                         <img src={ww3} className="imgc" />
                                       </div>
                                       <div className="c1">
                                         <img src={ww4} className="imgc" />
                                       </div>
                                       <div className="c1">
                                         <img src={ww5} className="imgc" />
                                       </div>
                                     
                                       
                                     </div>
                                     </div>


                             <div className="tradi">
                                     <div className="text">
                                         <h1>
                                      TRENDING IN INDIAN WEAR
                                         </h1>
                                     </div>
                                     <div className="cards">
                                       <div className="c1">
                                         <img src={tw1} className="imgc" />
                                       </div>
                                       <div className="c1">
                                         <img src={tw2} className="imgc" />
                                       </div>
                                       <div className="c1">
                                         <img src={tw3} className="imgc" />
                                       </div>
                                       <div className="c1">
                                         <img src={tw4} className="imgc" />
                                       </div>
                                       <div className="c1">
                                         <img src={tw5} className="imgc" />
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
                                                     <img src={sw1} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={sw2} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={sw3} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={sw4} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={sw5} className="imgc" />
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
                                                     <img src={wfw1} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={wfw2} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={wfw3} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={wfw4} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={wfw5} className="imgc" />
                                                   </div>
                                                 
                                                   
                                                 </div>
                                                 </div>

                                                              <div className="accessories">
                                                 <div className="text">
                                                     <h1>
                                                  TRENDING IN ACCESSORIES
                                                     </h1>
                                                 </div>
                                                 <div className="cards">
                                                   <div className="c1">
                                                     <img src={wac1} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={wac2} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={wac3} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={wac4} className="imgc" />
                                                   </div>
                                                   <div className="c1">
                                                     <img src={wac5} className="imgc" />
                                                   </div>
                                                 
                                                   
                                                 </div>
                                                 </div>
                                    
       
        </div>
    )
}
export default Women;