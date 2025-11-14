import React from 'react'

const getPages = (totalItems, itemsPerPage) => {
    const pages = [];
    if(totalItems <= 5){
        for (let i = 1; i <= totalItems; i++) {
        pages.push(i);
    }
    }
    else{
        if(itemsPerPage <=3){
            pages.push(1,2,3,'...', totalItems);
        }
        else if( itemsPerPage >= totalItems-2){
            pages.push(1,'...', totalItems-2, totalItems-1, totalItems);
        }
        else{
            pages.push(1,'...', itemsPerPage-1, itemsPerPage, itemsPerPage+1,'...', totalItems);
        }
    }
    return pages;
    
}   

const Pagination = ({page, pageHandler, dynamicPageNumbers}) => {
  return (
    <div className='mt-10 space-x-4'>
        <button disabled={page === 1} className={`${page === 1 ? "bg-red-400": "bg-red-500"} px-3 py-1 rounded-md cursor-pointer`}
        onClick={()=> pageHandler(page-1)}
        >Prev</button>
        {
            getPages(dynamicPageNumbers, page)?.map((item, index)=>{
            return <span key={index} onClick={()=> typeof item === "number" && pageHandler(item)}
            className={`cursor-pointer px-3 py-1 rounded-md ${page === item ? "font-bold text-red-600": "text-white"}`}
            >{item}</span>
        })}
        <button disabled={page === dynamicPageNumbers} className={`${page === dynamicPageNumbers ? "bg-red-400": "bg-red-500"} px-3 py-1 rounded-md cursor-pointer`}
        onClick={()=> pageHandler(page+1)} >Next</button>        
    
    </div>
  )
}

export default Pagination 