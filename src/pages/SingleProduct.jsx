import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import Loading from '../assets/Loading4.webm';
import Breadcrums from '../components/Breadcrums';
import { IoCafeOutline, IoCartOutline } from 'react-icons/io5';
import { getCart } from '../contex/CartContex';

const SingleProduct = () => {
    const params = useParams();
    // console.log(params);
    const [SingleProduct, setSingleProduct] = useState();
    const {addToCart} = getCart();

    const getSingleProduct = async () =>{
        try{
            const res = await axios.get(`https://fakestoreapi.com/products/${params.id}`);
            // console.log(res);
            // console.log(res.data);
            const product = res.data;
            setSingleProduct(product);
            console.log(product);
        }
        catch(error){
            console.log(error);
        }   
    }

    useEffect(()=>{
        getSingleProduct();
    },[])

    // const OriginalPrice = Math.round(SingleProduct.price + (SingleProduct.price * 20/100));


  return (
    <>
    {
        SingleProduct ? <div className='px-4 pb-4 md:px-0'> 
            <Breadcrums title = {SingleProduct.title}/>
            <div className='max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10'>
                {/* product image */}
                <div className='w-full'>
                    <img src={SingleProduct.image} alt={SingleProduct.title} className='md:w-full w-[220px] object-cover rounded-2xl'/>
                </div>

                {/* product details */}
                <div className='w-full flex flex-col gap-4'>
                    <h1 className='md:text-3xl text-xl font-bold text-gray-800'>{SingleProduct.title}</h1>
                    <p className='text-lg text-gray-700 font-semibold'><span className='capitalize'>{SingleProduct.category}/ {SingleProduct.brand}</span><span>{SingleProduct.rating.rate} :{SingleProduct.rating.count}</span></p>
                    
                    <p className='text-2xl font-bold text-gray-800'>${SingleProduct.price} &nbsp; 
                        {/* <span className='line-through text-gray-700'>${OriginalPrice}</span> */}
                        <span className='bg-red-500 rounded-md text-white px-4 py-1'>{SingleProduct.discount}% discount</span>
                    </p>
                    <p className='text-gray-600'>{SingleProduct.description}</p>

                    {/* quantity */}
                    <div className='flex gap-4 items-center'>
                        <label htmlFor="" className='text-sm font-medium text-gray-700'>Quantity :</label>
                        <input type="number" min={1} value={1} className='w-20 border-2 border-gray-300 rounded-lg px-3 py-1 focus:outline-none 
                        focus-ring-2 focus:ring-red-500'/>
                    </div>

                    <div className='flex gap-4 mt-4'> 
                        <button onClick={() => addToCart(SingleProduct)} className='bg-red-500 text-lg rounded-md px-6 py-2
                     text-white cursor-pointer flex gap-2 items-center justify-center font-semibold'><IoCartOutline className='w-6'/> Add to Cart</button>
                    </div>
                    
                    
                 </div>   
            </div>

        </div> : 
                <div className='flex justify-center items-center h-[400px]'> 
                            <video muted autoPlay loop>
                              <source src={Loading} type="video/webm"/>
                            </video>
                          </div>
    }
    </>
  )
}

export default SingleProduct