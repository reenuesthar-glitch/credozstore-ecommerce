import { createSlice } from "@reduxjs/toolkit";
import { INITIALSTATECART } from "./cartInitialState";

const CartSlice = createSlice({
  name: "cart",
  initialState: INITIALSTATECART,
  reducers: {
    addToCart: (state, action) => {
      const index = state.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) {
        state[index].quantity += action.payload.quantity;
      } else {
        const temp = action.payload;
        temp.quantity = 1;
        state.push(temp);
      }
    },
    removeFromCart: (state, action) => {
      return state.filter((item) => item.id !== action.payload.id);
    },
    clearCart: () => {
      return [];
    },
  },
});

export const { addToCart, clearCart, removeFromCart } = CartSlice.actions;

export default CartSlice.reducer;
