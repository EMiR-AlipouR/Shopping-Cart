import React from 'react'
import { MdDeleteOutline } from "react-icons/md";
import { shortenText } from '../helpers/helper';
import { useDispatch } from 'react-redux';
import {removeItem,increase,decrease} from "../feature/cart/cartSlice"

function BasketCard({data}) {
  const dispatch=useDispatch();
    const{image,title,quantity}=data;
  return (
    <div className='flex  justify-between items-center p-3 border border-dashed rounded-lg mb-2'>
        <img className='w-12 h-12' src={image} alt={title} />
        <p>{shortenText(title)}</p>
        <div className='flex'>
            {quantity===1&& <button className="bg-[#fe5d42]  text-white  border-none size-7 w-8 h-8 text-lg p-2! flex justify-center items-center rounded-lg cursor-pointer"   onClick={() => dispatch(removeItem(data))}><MdDeleteOutline/></button>}
            {quantity>1&& <button className="bg-[#fe5d42]  text-white  border-none size-7 w-8 h-8 text-lg p-2! flex justify-center items-center rounded-lg cursor-pointer"  onClick={() => dispatch(decrease(data))}> - </button>}
            <span className='size-7 w-8 h-8 text-lg flex justify-center items-center'>{quantity}</span>
            <button className="bg-[#fe5d42]  text-white  border-none size-7 w-8 h-8 text-lg p-2! flex justify-center items-center rounded-lg cursor-pointer" onClick={()=>dispatch(increase(data))}>+</button>
        </div>
    </div>
  )
}

export default BasketCard