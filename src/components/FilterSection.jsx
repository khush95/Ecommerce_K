import React from 'react'
import { getData } from '../contex/DataContex';

const FilterSection = ({search, setSearch, filterCategory, filterBrand, filterPrice, setFilterPrice, handleCategoryChange, handleBrandChange}) => {
  const {uniqueCategories, uniqueBrands} = getData();


  return (
    <div className='bg-gray-100 mt-10 p-4 rounded-md h-max hidden md:block'>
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
            onChange={(e) => setFilterPrice([filterPrice[0], Number(e.target.value)])} className='w-full'/>
            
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

    </div>
  )
}

export default FilterSection