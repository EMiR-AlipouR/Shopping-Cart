import { TbListDetails, TbShoppingBagCheck } from "react-icons/tb";
import { Link } from "react-router-dom";
import { shortenText } from "../helpers/helper";
import { useCard } from "../context/CardContext";
import { MdDeleteOutline } from "react-icons/md";
import { productQuantity } from "../helpers/helper";
import { useDispatch, useSelector } from "react-redux";
import {removeItem,addItem,increase,decrease} from "../feature/cart/cartSlice"
// ------------------------------------------------------------------
function Card({ data }) {
  // const [state, dispatch] = useCard();
  const state=useSelector(store=>store.cart);
  console.log("State Status is : ",state)
  // console.log("STATE IS : ==> ", state);
  const { id, image, title, price } = data;
  const dispatch=useDispatch();
  const quantity = productQuantity(state, id);
  // console.log("quantity : ", quantity);
  return (
    // div 270 && img H-W both 230px =>row = 3item
    <div className="w-[230px] mb-4!  p-5! flex flex-col items-start justify-start bg-[#ffff]  border-2 border-dashed border-[#e2e2e2] rounded-[20px]">
      <img
        src={image}
        alt={title}
        className=" w-[200px] h-[200px] p-5! mb-5! bg-[#ffff]"
      />
      <h3 className=" size-5 w-full mb-2! text-[#fe5d42] ">
        {shortenText(title)}
      </h3>
      <p className="text-[#6666] size-4 font-semibold mt-2.5! mb-8!">
        {price}$
      </p>
      <div className="size-6 h-6 text-[#fe5d42] cursor-pointer flex items-center justify-between w-full ">
        <Link to={`/products/${id}`}>
          <TbListDetails className="w-5 h-5" />
        </Link>
        <div className="flex">
          {quantity === 1 && (
            <button
              onClick={() => dispatch(removeItem(data))}
              className="bg-[#fe5d42]  text-white  border-none size-7 w-8 h-8 text-lg p-2! flex justify-center items-center rounded-lg cursor-pointer">
              <MdDeleteOutline />
            </button>
          )}

          {quantity > 1 && (
            <button
              onClick={() => dispatch(decrease(data))}
              className="bg-[#fe5d42]  text-white  border-none size-7 w-8 h-8 text-lg p-2! flex justify-center items-center rounded-lg cursor-pointer">
              -
            </button>
          )}
          <p
                 className="  border-none size-7 w-8 h-8 text-lg p-2! flex justify-center items-center rounded-lg cursor-pointer">
            {quantity>0 && quantity}
          </p>
          {quantity === 0 ? (
            <button
              onClick={() => dispatch(addItem(data))}
              className="bg-[#fe5d42]  text-white  border-none size-7 w-8 h-8 text-lg p-2! flex justify-center items-center rounded-lg cursor-pointer">
              <TbShoppingBagCheck />
            </button>
          ) : (
            <button
              onClick={() => dispatch(increase(data))}
              className="bg-[#fe5d42]  text-white  border-none size-7 w-8 h-8 text-lg p-2! flex justify-center items-center rounded-lg cursor-pointer">
              +
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Card;
