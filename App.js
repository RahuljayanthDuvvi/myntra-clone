import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Header from './components/Header.js';
import Body from './components/Body.js';
//import Footer from './components/Footer.js';
import Men from './components/Men.js';
import Women from './components/women.js';
import Login from './components/Login.js';
import MenTshirts from './components/MenTshirts.js'; 
import ProductDetails from "./components/productDeatails.js";// ✅ ADD THIS
import Cart from "./components/cart.js";
import Shirts from "./components/menShirts.js";
import WomenKurtis from "./components/WomenKurti.js";

function App() {
  return (
    <div className="App">
      <BrowserRouter>

        <Header />

        <Routes>
          <Route path='/' element={<Body />} />
          <Route path="/Men" element={<Men />} />
           <Route path="/shirts" element={<Shirts />} />
  <Route path="/tshirts" element={<MenTshirts />} />

  <Route path="/product/:type/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          
          <Route path="/kurtis" element={<WomenKurtis />} />
          <Route path="/Login" element={<Login />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;