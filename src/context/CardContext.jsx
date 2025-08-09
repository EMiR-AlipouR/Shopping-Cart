import { createContext, useContext, useReducer } from "react";
// import { sumProducts } from "../helpers/helper";

// -------------------------------------------------
const CardContext = createContext();

// -------------------------------------------------
const initialState = {
  selectedItems: [],
  itemsCounter: 0,
  total: 0,
  checkOut: false, // payment status
};

const reducer = (state, action) => {
  console.log("action is : ", action);
  switch (action.type) {
    case "ADD-ITEM":
      if (!state.selectedItems.find((item) => action.payload.id === item.id)) {
        // state.selectedItems.push({ ...action.payload, quantity: 1 });
      }
      return {
        ...state,
        checkOut: false,
        ...sumProducts(state.selectedItems),
      };
    case "REMOVE-ITEM":
      const newSelectItems = state.selectedItems.filter(
        (item) => item.id !== action.payload.id
      );
      return {
        ...state,
        selectedItems: newSelectItems,
        checkOut: false,
        ...sumProducts(newSelectItems),
      };
    case "INCREASE":
      const increaseIndex = state.selectedItems.findIndex(
        (item) => item.id === action.payload.id
      );
      // state.selectedItems[increaseIndex].quantity++;
      return {
        ...state,
        ...sumProducts(state.selectedItems),
      };
    case "DECREASE":
      const decreaseIndex = state.selectedItems.findIndex(
        (item) => item.id === action.payload.id
      );
      // state.selectedItems[decreaseIndex].quantity--;

      return {
        ...state,
        ...sumProducts(state.selectedItems),
      };
    case "CHECKOUT":
      return {
        selectedItems: [],
        itemsCounter: 0,
        total: 0,
        checkOut:true,
      };
    default:
      throw new Error("Invalid action");
  }
};
 
function CardProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <CardContext.Provider value={{ state, dispatch }}>
        {children}
      </CardContext.Provider>
    </>
  );
}

const useCard = () => {
  const { state, dispatch } = useContext(CardContext);
  return [state, dispatch];
  // return card
};

export default CardProvider;
export { useCard };
// export  {CardProvider,useCard};
