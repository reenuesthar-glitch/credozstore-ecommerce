import React, { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import SearchResultsPage from "../pages/search-products";
// import CartPage from "../pages/cart";
import LoginForm from "../pages/login";
import RegisterForm from "../pages/register";
import PageNotFound from "../pages/404";
import LayoutHome from "../layout";
import ProductDetails from "../pages/product-details";
import PrivateRoute from "../components/private-route";
const CartPage = lazy(() => import("../pages/cart"));
export default function CustomRoutes() {
  return (
    <Suspense fallback={<div>loading...</div>}>
      <Routes>
        <Route path="/" element={<LayoutHome />}>
          //child routing
          <Route index element={<SearchResultsPage />} />
          <Route
            path="category/:categoryName"
            element={<SearchResultsPage />}
          />
          <Route
            path="cart"
            element={
              <PrivateRoute>
                <CartPage />
              </PrivateRoute>
            }
          />
          <Route
            path="category/:categoryName/:id"
            element={<ProductDetails />}
          />
        </Route>
        <Route path="/login" element={<LoginForm />} />
        <Route path="/sign-up" element={<RegisterForm />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
}
