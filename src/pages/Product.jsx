import React, { useEffect, useState } from 'react'
import { getData } from '../contex/DataContex';
import FilterSection from '../components/FilterSection';
import Loading from '../assets/Loading4.webm'
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import Lottie from 'lottie-react';
import notFound from '../assets/notFound.json'
import MobileFilter from '../components/MobileFilter';

const Product = () => {

  const {data, fetchAllProducts} = getData();
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterBrand, setFilterBrand] = useState("All");
  const [filterPrice, setFilterPrice] = useState([0,5000]);
  const [page, setPage] = useState(1);
  const [openFilter, setOpenFilter] = useState(false);
  

  useEffect(()=>{
    fetchAllProducts()
    window.scrollTo(0,0);
  },[])

  const handleCategoryChange = (e) => {
    setFilterCategory(e.target.value);
    setPage(1);
    setOpenFilter(false);
    console.log(filterCategory);
    console.log(e.target.value);
  }

  const handleBrandChange = (e) => {
    setFilterBrand(e.target.value);
    setPage(1);
    setOpenFilter(false);
  }

  const pageHandler = (pageNumber) => {
    setPage(pageNumber);
    window.scrollTo(0,0);
  }



  const filteredData = data?.filter((item)=>{
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory === "All" || item.category === filterCategory;   
    const matchesBrand = filterBrand === "All" || item.brand === filterBrand;
    const matchesPrice = item.price >= filterPrice[0] && item.price <= filterPrice[1];    
    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  })

 const dynamicPageNumbers = Math.ceil(filteredData?.length / 8);

  useEffect(()=>{
    // console.log("Filtered Data:", filteredData);
    // setData(filteredData);
  },[search, filterCategory, filterBrand, filterPrice])

   

  return (
    <div>
      <div className='max-w-6xl mx-auto px-4 mb-10'> 
        <MobileFilter openFilter={openFilter} setOpenFilter={setOpenFilter} search={search} setSearch={setSearch} filterCategory={filterCategory} setFilterCategory={setFilterCategory} 
              filterBrand={filterBrand} setFilterBrand={setFilterBrand} filterPrice={filterPrice} setFilterPrice={setFilterPrice} 
              handleBrandChange={handleBrandChange} handleCategoryChange={handleCategoryChange}/>
        {
          data?.length > 0 ? (
            <>
            <div className='flex gap-8'>
              <FilterSection search={search} setSearch={setSearch} filterCategory={filterCategory} setFilterCategory={setFilterCategory} 
              filterBrand={filterBrand} setFilterBrand={setFilterBrand} filterPrice={filterPrice} setFilterPrice={setFilterPrice} 
              handleBrandChange={handleBrandChange} handleCategoryChange={handleCategoryChange}/>
              {
                filteredData?.length > 0 ? (
                  <div className='flex flex-col justify-center items-center'> 
                    <div className='grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-7 mt-10'>
                    {
                      filteredData?.slice(page*8-8, page*8).map((product,index)=>{
                        return <ProductCard key={index} product={product}/>
                      }
                  )}
                  
                  </div>
                  <Pagination page={page} pageHandler={pageHandler} filteredData={filteredData} dynamicPageNumbers={dynamicPageNumbers}/> 
                </div>
                ) : (
                  <div className='flex justify-center items-center md:h-[600px] md:w-[900px] mt-10'> 
                  <h1 className='t absolute top-40 ext-3xl font-bold text-red-400'>No Products Found</h1>
                   <Lottie animationData={notFound} loop={true} className='w-96 h-96' />
                  </div>
                )
              }
              
              
            </div>
            
            </>
          ): (
          <div className='flex justify-center items-center h-[400px]'> 
            <video muted autoPlay loop>
              <source src={Loading} type="video/webm"/>
            </video>
          </div>
        )
        }
        
      </div>
      
    </div>
  )
}

export default Product