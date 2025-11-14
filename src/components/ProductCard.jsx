import React, { useContext } from 'react'
import { IoCartOutline } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { getCart } from '../contex/CartContex';

const ProductCard = ({product}) => {
  const nevigate = useNavigate();
  const {addToCart, cartItem} = getCart();
  console.log(cartItem);
    // console.log(product);
  return (
    <div className='border relative border-gray-100 rounded-2xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all p-2 h-max'>
        <img src={product.image} className='bg-gray-100 aspect-square' alt={product.title} onClick={()=>nevigate(`/products/${product.id}`)}/>
        <h1 className='font-semibold line-clamp-2 p-1'>{product.title}</h1>
        <p className='my-1 text-lg text-gray-800 font-bold'>${product.price}</p>
        <button className='bg-red-500 text-lg rounded-md px-3 py-2 text-white w-full cursor-pointer 
        flex gap-2 items-center justify-center font-semibold' onClick={() => addToCart(product)}><IoCartOutline className='w-6 h-6'/> Add to Cart</button>
    </div>
  )
}

export default ProductCard