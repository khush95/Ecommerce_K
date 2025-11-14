import React from 'react'
import { FaFilter } from 'react-icons/fa6'
import { getData } from '../contex/DataContex';

const MobileFilter = ({openFilter, setOpenFilter, search, setSearch, filterCategory, filterBrand, filterPrice, setFilterPrice, handleCategoryChange, handleBrandChange}) => {
    const {uniqueCategories, uniqueBrands} = getData();
  return (
    <>
    <div className='md:hidden bg-gray-100 flex items-center justify-between px-4 p-2 mt-5'>
        <h1 className='font-semibold text-xl'>Filters</h1>
        <FaFilter onClick={()=>setOpenFilter(!openFilter)} className='text-gray-800'/>
    </div>
    <div>
        {openFilter ? <div className='bg-gray-100 p-2 md:hidden'>
             <input type="text" 
        placeholder='Search Products...' 
        value={search}  onChange={(e)=>setSearch(e.target.value)}
        className='bg-white p-2 rounded-md border-gray-400 border-2'/>

        {/* category only data */}
        <h1 className='font-semibold mt-5 text-xl'>Category</h1>
        <div className='flex flex-col gap-2 mt-3'>
            {
              uniqueCategories?.map((item,index)=>{
                return (
                  <div key={index} className='flex gap-2'>
                      <input type="checkbox" name={item} checked={filterCategory === item} value={item} onChange={handleCategoryChange}/>
                      <button className='uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md cursor-pointer w-full text-left'>
                          {item}
                      </button>
                  </div>
                )
              })  
            }
        </div>

        {/* Brand only data */}
         <h1 className='font-semibold mt-5 text-xl'>Brand</h1>
        {/* <div className='flex flex-col gap-2 mt-3'>
            {
              uniqueBrands?.map((item,index)=>{
                return (
                  <div key={index} className='flex gap-2'>
                      <input type="checkbox" />
                      <button className='uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md cursor-pointer w-full text-left'>
                          {item}
                      </button>
                  </div>
                )
              })  
            }
        </div> */}

        <select name='' id='' className='w-full mt-3 p-2 border-2 border-gray-400 rounded-md'
        value={filterBrand} onChange={handleBrandChange}
        >
            <option value="All">All Brands</option>
            {uniqueBrands?.map((item,index)=>{
                return (
                  <option key={index} value={item}>
                    {item}
                  </option>
                )
              })}
        </select>

        {/* Price Range */}
        <h1 className='font-semibold mt-5 text-xl'>Price Range</h1>
        <div className='flex flex-col gap-2 mt-3'>
            <label htmlFor="">Price Range: ${filterPrice[0]} - ${filterPrice[1]}</label>
            <input type="range"name="" id="" min={0} max={5000}value={filterPrice[1]} 
            onChange={(e) => setFilterPrice([filterPrice[0], Number(e.target.value)])} className='w-[200px] transition-all'/>
            
        </div>
        <button className='bg-red-500 text-white px-3 py-2 rounded-md cursor-pointer w-full mt-5'
        onClick={()=>{
          setSearch("");
          handleCategoryChange({target:{value:"All"}});
          handleBrandChange({target:{value:"All"}});
          setFilterPrice([0,5000]);
        }}>
            Reset Filters
        </button>
        </div> : null}
    </div>
    </>
  )
}

export default MobileFilter