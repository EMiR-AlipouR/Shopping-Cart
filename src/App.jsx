import { Routes, Route, Navigate } from "react-router-dom";
import ProductsPage from "./Pages/ProductsPage";
import DetailsPage from "./Pages/DetailsPage";
import PageNotFound from "./Pages/404";
import CheckOutPage from "./Pages/CheckOutPage";
// import { ProductsProvider } from "./context/ProductsContext";
// import CardProvider from "./context/CardContext";
import Layout from "./layout/layout"; // import problem for small/capital L in Layout
// ------------------------------------------------------------------

function App() {
  return (
    <div className=" select-none">
      {/* <CardProvider>
        <ProductsProvider> */}
      <Layout>
          <Routes>
            <Route index element={<Navigate to="/Products" replace />} />
            <Route path="/Products" element={<ProductsPage />} />
            <Route path="/Products/:id" element={<DetailsPage />} />
            <Route path="/CheckOut" element={<CheckOutPage />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
      </Layout>
        {/* </ProductsProvider>
      </CardProvider> */}
    </div>
  );
}

export default App;
