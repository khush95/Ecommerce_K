import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContex = createContext(null);

export const CartProvider = ({children})=>{
    const [cartItem, setCartItem] = useState(() => {
  const storedCart = localStorage.getItem('cartItem');
  return storedCart ? JSON.parse(storedCart) : [];
});

    const addToCart = (product) => {
        const isItemInCart = cartItem.find(item => item.id === product.id);
        if(isItemInCart) {
            //incresse the quantity
            const updatedCart = cartItem.map(item => {
                if(item.id === product.id) {
                    return {...item, quantity: item.quantity + 1};
                }
                return item;
            }); 
            setCartItem(updatedCart);
            toast.success("Product quantity increased");
        }
        else{
            //add new item with quatity 1
            setCartItem([...cartItem, {...product, quantity: 1}]);
            toast.success("Product added to cart");
        }
        // setCartItem([...cartItem, product]);
        // console.log(cartItem);
    }

    const updateQuantity = (productId, action) => {
        const updatedCart = cartItem.map(item => {
            if(item.id === productId) { 
                let newQuantity = item.quantity;
                if(action === 'increase') {
                    newQuantity++;
                    toast.success("Quantity is increased");
                }
                else if(action === 'decrease') {
                    newQuantity--;
                    toast.success("Quantity is deccreased");
                }
                 return newQuantity >0 ? {...item, quantity: newQuantity} : null;
            }       
            return item;
        }).filter(item => item !== null); // Remove null items
        setCartItem(updatedCart);
    }   

    const deleteItem = (productId) => {
        const updatedCart = cartItem.filter(item => item.id !== productId);
        toast.success("Product removed from cart");
        setCartItem(updatedCart);
    }


    return(<CartContex.Provider value={{cartItem, setCartItem, addToCart, updateQuantity, deleteItem}}>
        {children}
    </CartContex.Provider>)
}

export const getCart = () => useContext(CartContex) 