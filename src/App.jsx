import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'
import axios from 'axios'
import Footer from './components/Footer'
import SingleProduct from './pages/SingleProduct'
import CategoryProduct from './pages/CategoryProduct'
import { getCart } from './contex/CartContex'
import ProtectedRoute from './components/ProtectedRoute'

const App = () =>{

  const [location, setLocation] = useState();
  const [openDropDown, setOpenDropDown ] =useState(false);
  const {cartItem, setCartItem} = getCart();

  const getLocation = async ()=>{
    navigator.geolocation.getCurrentPosition(async pos =>{
      const {latitude, longitude} = pos.coords;
      // console.log(latitude, longitude);

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try {
        const location = await axios.get(url);
        const exactLocation = location.data.address;
        setLocation(exactLocation);
        setOpenDropDown(false)

      }
      catch(error){
          console.log(error);
      }
  
    })
  }

  useEffect (()=>{
    getLocation()
  }, [])

  //Loading cart items from local storage on initial render
  useEffect(()=>{
    const storedCart = localStorage.getItem('cartItem');
    if(storedCart){
      setCartItem(JSON.parse(storedCart));
    }
  },[])

  //saving cart items to local storage whenever cartItem state changes
  useEffect(()=>{
    console.log('Saving cart:', cartItem);
    localStorage.setItem('cartItem', JSON.stringify(cartItem));
  }, [cartItem])  


  return(
    <BrowserRouter >
      <Navbar location = {location} getlocation = {getLocation} openDropDown = {openDropDown} setOpenDropDown = {setOpenDropDown}/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/products' element={<Product/>}></Route>
        <Route path='/products/:id' element={<SingleProduct/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/cart' element={<ProtectedRoute><Cart location={location} getLocation={getLocation}/></ProtectedRoute>}></Route>
        <Route path='/category/:category' element={<CategoryProduct/>}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}


export default App
