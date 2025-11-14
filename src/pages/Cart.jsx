import React from "react";
import { getCart } from "../contex/CartContex";
import Lottie from "lottie-react";
import { FaRegTrashAlt } from "react-icons/fa";
import { LuNotebookText } from "react-icons/lu";
import { MdDeliveryDining } from "react-icons/md";
import { GiShoppingBag } from "react-icons/gi";
import { useUser } from "@clerk/clerk-react";
import { Navigate, useNavigate } from "react-router-dom";
import emptyCart from "../assets/empty-cart.png";


const Cart = ({location, getLocation}) => {
  const { cartItem,  updateQuantity, deleteItem} = getCart();
  const {user} = useUser();
  const navigate = useNavigate();
  // console.log(user);

  const totalPrice = cartItem.reduce((total, item) => total + item.price*item.quantity, 0);


  return (
    <div className="max-w-6xl mx-auto mt-10 mb-5 px-4 md:px-0 overflow-x-hidden">
      {cartItem.length > 0 ? (
        <div>
          <h1 className="font-bold text-2xl">Cart Item ({cartItem.length})</h1>
          <div>
            <div className="mt-10">
              {cartItem.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="bg-gray-100 p-5 rounded-md flex item-center justify-between mt-3 w-full"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-20 h-20 rounded-md"
                      />
                      <div>
                        <h1 className="md:w-[300px] md:line-clamp-2">{item.title}</h1>
                        <p className="text-red-500 font-bold text-lg mt-2">
                          ${item.price}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4 bg-red-500 text-white p-2 rounded-md font-bold text-xl justify-center items-center h-max">
                      <button onClick={() => updateQuantity(item.id, "decrease")} className="cursor-pointer">-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, "increase")}  className="cursor-pointer">+</button>
                    </div>
                    <span onClick={() => deleteItem(item.id)} className="hover:bg-white/60 transition-all rounded-full p-3 hover:shadow-2xl h-max" >
                      <FaRegTrashAlt className="text-red-500 text-2xl cursor-pointer" />
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-20">
              <div className="bg-gray-100 rounded-md p-7 mt-4 space-y-2">
                <h1 className="text-gray-800 font-bold text-xl">Delivery Info</h1>
                <div className="flex flex-col space-y-1">
                  <label htmlFor="">Full Name</label>
                  <input type="text" placeholder="Enter your name" className="p-2 rounded-md" value={user.fullName}/>
                </div>
                <div className="flex flex-col space-y-1">
                  <label htmlFor="">Address</label>
                  <input type="text" placeholder="Enter your address" className="p-2 rounded-md" value={location?.county}/> 
                </div>
                <div className="flex w-full gap-5"> 
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">State</label>
                    <input type="text" placeholder="Enter your state" className="p-2 rounded-md" value={location?.state}/> 
                  </div>
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">Postcode</label>
                    <input type="text" placeholder="Enter your postcode" className="p-2 rounded-md" value={location?.postcode}/> 
                  </div>
                </div>
                <div className="flex w-full gap-5"> 
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">Country</label>
                    <input type="text" placeholder="Enter your country" className="p-2 rounded-md" value={location?.country}/> 
                  </div>
                  <div className="flex flex-col space-y-1 w-full">
                    <label htmlFor="">Phone Number</label>
                    <input type="text" placeholder="Enter your number" className="p-2 rounded-md"/> 
                  </div>
                </div>
                <button className="bg-red-500 text-white px-3 py-1 rounded-md mt-3 cursor-pointer">Submit</button>
                <div className="flex items-center justify-center w-full text-gray-700"> 
                --------------OR-------------
              </div>
              <div className="flex justify-center">
                <button onClick={getLocation()} className="bg-red-500 text-white px-3 py-2 rounded-md cursor-pointer">Detect Location</button>
              </div>
              </div>
              <div className="bg-white border border-gray-100 shadow-xl rounded-md p-7 mt-4 space-y-2 h-max">
                <h1 className="text-gray-800 font-bold text-xl">Bill Details</h1>
                <div className="flex justify-between items-center">
                  <h1 className="flex gap-1 items-center text-gray-700"><span><LuNotebookText/></span>Items total</h1>
                  <p>${totalPrice}</p>
          
                </div>
                <div className="flex justify-between items-center">
                  <h1 className="flex gap-1 items-center text-gray-700"><span><MdDeliveryDining/></span>Delivery Charge</h1>
                  <p className="text-red-500 fonr-semibold"><span className="text-gray-600 line-through">$25</span> FREE</p>
                </div>
                <div className="flex justify-between items-center">
                  <h1 className="flex gap-1 items-center text-gray-700"><span><GiShoppingBag/></span>Handling Charge</h1>
                  <p className="text-red-500 fonr-semibold">$5</p>
                </div>
                <hr className="text-gray-200 mt-2"/>
                <div className="flex justify-between items-center">
                  <h1 className="font-semibold text-lg">Total Payable</h1>
                  <p className="font-semibold text-lg">${totalPrice + 5}</p>
                </div>
                <div>
                  <h1 className="font-semibold text-gray-700 mb-3 mt-7">Apply Promo Code</h1>
                  <div className="flex gap-3">
                    <input type="text" placeholder="Enter Promo Code" className="w-full border-gray-300 rounded-md p-2"/>
                    <button className="bg-white text-black border border-gray-200 px-4 cursor-pointer py-1 rounded-md">Apply</button>
                  </div>
                </div>
                <button className="bg-red-500 text-white w-full mt-7 py-2 rounded-md cursor-pointer font-semibold">Proceed to Checkout</button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center h-[600px]">
          <h1 className=" text-red-500 font-bold text-5xl text-muted">Oh no! Your cart is empty</h1>
          <img src={emptyCart} alt="" className="w-[400px]" />
          <button onClick={()=>navigate('/products')} className="bg-red-500 text-white px-3 py-2 rounded-md cursor-pointer">Continue Shopping</button>
        </div>
      )}
    </div>
  );
};

export default Cart;
