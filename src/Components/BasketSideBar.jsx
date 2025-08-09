import React from "react";
import { FaHashtag } from "react-icons/fa";
import { TbChecklist } from "react-icons/tb";
import { BsPatchCheck } from "react-icons/bs";
import{checkOut} from "../feature/cart/cartSlice"
import { useDispatch } from "react-redux";
function BasketSideBar({ data }) {
  const dispatch=useDispatch();
    console.log(data)
  return (
    <div className="w-[23%] p-5 border-2 border-dashed border-orange-600 rounded-lg h-fit">
      <div className="text-orange-600 flex items-center gap-1 " >
        <TbChecklist  />
        <p>total :</p>
        <span className="text-gray-500">{data.total} $</span>
      </div>
      <div className="text-orange-600 flex items-center gap-1" >
        <FaHashtag  />
        <p>quantity :</p>
        <span className="text-gray-500">{data.itemsCounter}</span>
      </div>
      <div className="text-orange-600 flex items-center gap-1" >
        <BsPatchCheck  />
        <p>status :</p>
        <span className="text-gray-500">{!data.checkOut&&<p>Pending...</p>}</span>
      </div>
        <button className="bg-orange-600 text-white p-1 rounded-lg my-4" onClick={()=>dispatch(checkOut(data))}>CheckOut</button>
    </div>
  );
}

export default BasketSideBar;
