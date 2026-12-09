import { configureStore } from '@reduxjs/toolkit'; 
import cartReducer from './cartSlice'; 
import categoriesReducer from './categoriesSlice'; 
import productsReducer from './productsSlice';

const savedCart = localStorage.getItem('cart');
const preloadedState = savedCart ? { cart: { items: JSON.parse(savedCart) } } : undefined;
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    categories: categoriesReducer,
    products: productsReducer,
  },
  preloadedState: preloadedState,
});
store.subscribe(() => {
  localStorage.setItem('cart', JSON.stringify(store.getState().cart.items));
});
