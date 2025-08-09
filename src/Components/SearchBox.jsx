import React from 'react'
import { ImSearch } from "react-icons/im";
import { createQueryObject } from '../helpers/helper';
function SearchBox({search ,setSearch,setQuery}) {
      const searchHandler = () => {
    setQuery((query)=> createQueryObject(query,{search}))
  };

  return (
          <div className="flex items-center  mb-5! ">
        <input
          className="mr-2! border-dashed border-2 pl-2! py-0.5!   rounded-md border-[#fe5d42] text-[#fe5d42] outline-none  bg-[#ffffff] w-60 "
          type="text"
          placeholder="Search : "
          value={search}
          onChange={(e) => setSearch(e.target.value.toLowerCase().trim())}
        />
        <button
          onClick={searchHandler}
          className="bg-[#fe5d42] text-white border-none size-7 w-8 h-8 text-lg p-2! flex justify-center items-center rounded-lg cursor-pointer">
          <ImSearch />
        </button>
      </div>
  )
}

export default SearchBox