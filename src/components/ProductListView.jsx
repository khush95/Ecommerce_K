import React from 'react'
import { useNavigate } from 'react-router-dom';
import { getCart } from '../contex/CartContex';
import { IoCartOutline } from 'react-icons/io5';

const ProductListView = ({product}) => {
    const navigate = useNavigate();
    const {addToCart} = getCart();
  return (
    <div className='space-y-4 mt-2 rounded-md'>
        <div className='bg-gray-100 flex gap-7 item-center p-2 rounded-md'>
            <img src={product.image} alt={product.title} className='w-25 h-25 md:w-60 md:h-60 rounded-md cursor-pointer' onClick={navigate(`/products/${product.id}`)}/>
            <div className='space-y-3'>
                <h1 className='font-bold text-lg md:text-xl line-clamp-3 hover:text-red-400 md:w-full w-[220px]' onClick={navigate(`/products/${product.id}`)}>{product.title}</h1>
                {/* <p className='text-gray-600 text-lg line-clamp-3'>{product.description}</p> */}
                <p className='font-semibold flex item-center text:2xl md:text-3xl'>${product.price}</p>
                <p className='text-sm'>FREE delivery Fri, 18 Oct<br />
                Or fastest delivery Tomorrow, 17 Apr</p>
                <button className='bg-red-500 text-sm md:text-lg rounded-md px-3 py-2 text-white w-full cursor-pointer 
                flex gap-2 items-center justify-center font-semibold' onClick={() => addToCart(product)}>
                <IoCartOutline className='w-6 h-6'/> Add to Cart</button>            
            </div>
        </div>
    </div>
  )
}

export default ProductListView