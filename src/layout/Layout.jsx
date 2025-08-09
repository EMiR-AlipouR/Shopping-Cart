import React from "react";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
// import { useCard } from "../context/CardContext";
function Layout({ children }) {
    // const [state]=useCard()
    const state=useSelector(store=>store.cart)
  return <>
  
  <header className=" bg-[#fe5d42] flex justify-between items-center font-semibold text-3xl px-5 mb-10 p-2.5 rounded-xl text-white">
    <Link to='/products'>EMiR-WeB</Link>
    <Link to='/checkout' className=" relative">
    <PiShoppingCartSimpleBold className="w-8 h-8 bg-white text-[#fe5d42] rounded-md p-1 relative"/>
    {!!state.itemsCounter && <span className=" text-sm bg-black absolute -top-2.5 -right-3 w-5 h-5 rounded-full text-center">{state.itemsCounter}</span>}
    </Link>
  </header>
  {children}
  <footer  className=" bg-[#fe5d42] flex justify-center items-center mb-1 px-5  p-2.5 rounded-xl text-white h-14">Developed By EMiR whit ❤︎</footer>
  <hr  className="text-white"/>
  
  </>;
}

export default Layout;
