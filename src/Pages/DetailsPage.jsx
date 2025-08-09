import React, { useEffect } from "react";
// import { useProductsDetails } from "../context/ProductsContext";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import Loader from "../Components/Loader";
import { SiOpenproject } from "react-icons/si";
import { IoMdPricetag } from "react-icons/io";
import { FaArrowLeft } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { fetchProducts } from "../feature/products/productsSlice";
function DetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  // const productDetails=useProductsDetails(+id);
  const productDetails = useSelector((state) =>
    state.products.products.find((i) => i.id === +id)
  );
  console.log(productDetails);
  if (!productDetails) return <Loader />;
  return (
    <div className="flex  justify-center  mb-10 min-h-[calc(100vh-210px)]">
      <img
        className="w-75 h-70 px-6 py-3 bg-white rounded-4xl border border-dashed border-orange-600 m-2.5 mr-15"
        src={productDetails.image}
        alt=""
      />
      <div className=" border border-dashed p-5 rounded-4xl h-fit">
        <h1 className="font-bold text-2xl text-orange-600">
          {productDetails.title}
        </h1>
        <p className="my-10 w-120 text-gray-500">
          {productDetails.description}
        </p>
        <span className="flex items-center">
          <SiOpenproject className="mr-2 text-orange-600" />{" "}
          {productDetails.category}
        </span>
        <div className="flex justify-between mt-4">
          <span className="flex items-center">
            <IoMdPricetag className="mr-2 text-orange-600" />
            {productDetails.price}
          </span>
          <Link
            className="flex items-center bg-orange-600 p-1 rounded-lg  "
            to="/products">
            <FaArrowLeft className="mr-2 text-white " />
            <span className="text-white">Back to Shop</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DetailsPage;
