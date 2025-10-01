import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import logger from "redux-logger";
export const store = configureStore({
  reducer: {
    // Add your reducers here
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});
