import { useDispatch, useSelector } from "react-redux";
import BasketCard from "../Components/BasketCard";
import BasketSideBar from "../Components/BasketSideBar";
// import { useCard } from "../context/CardContext";

function CheckOutPage() {
  // const [state, dispatch] = useCard();
  const state=useSelector(store=>store.cart)
  // const clickHandler = (type, payload) => {
  //   return dispatch({ type, payload });
  // };
  
    if (!state.itemsCounter) { return(
      <div className="text-center text-2xl font-semibold my-10">
        Your Basket is Empty
      </div>
    );
    }

  return (
    <div className="mb-10 flex justify-between ">
      {!state.checkout && (
        <BasketSideBar
          className="w-[30%]"
          data={state}
          
        />
      )}
      <div className="w-[70%]">
        {state.selectedItems.map((product) => (
          <BasketCard
            key={product.id}
            data={product}
            
          />
        ))}
      </div>
      
    </div>
  );
}

export default CheckOutPage;
