import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart', 
  initialState: { items: [] }, 
  reducers: {
    addToCart(state, action) {
      const { product, count } = action.payload; 
      const found = state.items.find((item) => item.id === product.id);
      if (found) {
        found.count = found.count + count;
      } else {
        state.items.push({ ...product, count: count });
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    changeCount(state, action) {
      const { id, delta } = action.payload;
      const found = state.items.find((item) => item.id === id);
      if (found && found.count + delta >= 1) {
        found.count = found.count + delta;
      }
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, changeCount, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
