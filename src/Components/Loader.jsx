import { ClipLoader } from "react-spinners";

function Loader() {
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full">
        <ClipLoader
            color="#fe5d42"
            size={100}
            className="flex justify-center items-center h-screen w-full"
        />
        <p className="text-center text-lg text-gray-500 mt-4">
            Loading, please wait...
        </p>
    </div>
  )
}

export default Loader