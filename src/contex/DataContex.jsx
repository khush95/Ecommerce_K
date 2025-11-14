import axios from "axios";
import { createContext, useContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const DataContex = createContext(null);

export const DataProvider = ({children})=>{
    const [data, setData] = useState();

    //fetching all products from api
    const fetchAllProducts = async () =>{
        try{
            const res = await axios.get('https://fakestoreapi.com/products');
            // console.log(res);
            const productsData = res.data
            setData(productsData);

        }
        catch(error){
            console.log(error);
        }
    }

    const getUniqueCategories = (data, property) => {
    
            let newVal = data?.map((curElem)=>{
                return curElem[property];
            })
            return (newVal = ["All", ...new Set(newVal)]);
        }
        const uniqueCategories = getUniqueCategories(data, "category");
        const uniqueBrands = getUniqueCategories(data, "brand");
    
    return(<DataContex.Provider value={{data, setData, fetchAllProducts, uniqueCategories, uniqueBrands}}>
        {children}
    </DataContex.Provider>)

}

export const getData = () => useContext(DataContex)


