import { createQueryObject } from "../helpers/helper";
import { FaListUl } from "react-icons/fa";
import {categories} from "../Constants/list"
// const activeLiStyles ="bg-yellow-500 text-red-500";


function SideBar({ query,setQuery }) {
  const categoryHandler = (e) => {
    const { tagName } = e.target;
    const category = e.target.innerText.toLowerCase();
    if (tagName !== "LI") return;
    setQuery((query) => createQueryObject(query, { category }));

    console.log(category);
  };

  return (
    <div className="w-[200px] h-fit m-2.5! p-5! ml-8! bg-[#fff] border-2 border-dashed border-[#e2e2e2] rounded-3xl">
     <div className="w-50 flex  items-center mb-2.5  text-[#fe5d42] font-medium">
        <FaListUl color="#fe5d42" />
        <p className="ml-2.5!">categories</p>
      </div>
      <ul onClick={categoryHandler}>
        {categories.map((item) => (
          <li className={` p-1.5! select-none  cursor-pointer hover:text-[#fe5d42] ${item.type.toLowerCase()==query.category ?"text-[#fe5d42] border bg-[#fe6c42]/20 rounded-2xl pl-2!":  null}`} key={item.id}>{item.type}</li>
        ))}
      </ul>
    </div>
  );
}

export default SideBar;
