import React from "react";
import Header from "./components/header";
import ProductDetails from "./pages/product-details";
import SearchResultsPage from "./pages/search-products";
import CartPage from "./pages/cart";
import LoginForm from "./pages/login";
import RegisterForm from "./pages/register";
import CustomRoutes from "./routes";
import AuthProvider from "./context/authContext";
import CustomAlertProvider from "./context/alertContext";
import { Provider } from "react-redux";
import { store } from "./redux/store";

export default function App() {
  return (
    <div>
      {/* <Header />
      <RegisterForm /> */}
      <Provider store={store}>
        <AuthProvider>
          <CustomAlertProvider>
            <CustomRoutes />
          </CustomAlertProvider>
        </AuthProvider>
      </Provider>
    </div>
  );
}
