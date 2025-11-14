import React from 'react'
import { getData } from '../contex/DataContex';
import { useNavigate } from 'react-router-dom';

const Category = () => {
    // const {uniqueCategories} = getData();
    const {data} = getData();
    const navigate = useNavigate();

    const getUniqueCategories = (data, property) => {
    
            let newVal = data?.map((curElem)=>{
                return curElem[property];
            })
            return (newVal = [...new Set(newVal)]);
        }
        const uniqueCategories = getUniqueCategories(data, "category");
    
    console.log(uniqueCategories);

    // useEffect(()=>{
    //     fetchAllProducts()
    // },[])

  return (
    <div className='bg-[#101829]'>
        <div className='max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-center md:justify-around py-7 px-4'>
            {
                uniqueCategories?.map((item,index)=>{
                    return <div key={index}>
                        <button onClick={()=> navigate(`/category/${item}`)} className='uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md cursor-pointer'>
                            {item}
                        </button>
                    </div>
                })
            }

        </div>

    </div>
  )
}

export default Category