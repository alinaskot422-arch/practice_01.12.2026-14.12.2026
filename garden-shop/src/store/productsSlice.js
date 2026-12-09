import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getAllProducts, getCategoryProducts, getProductById } from '../api';
export const fetchProducts = createAsyncThunk('products/fetchProducts', getAllProducts);
export const fetchCategoryProducts = createAsyncThunk('products/fetchCategoryProducts', getCategoryProducts);
export const fetchProduct = createAsyncThunk('products/fetchProduct', getProductById);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    all: { items: [], status: 'idle' }, 
    category: { info: null, items: [], status: 'idle' }, 
    current: { item: null, status: 'idle' }, 
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.all.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.all.status = 'succeeded';
        state.all.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.all.status = 'failed';
      })


      .addCase(fetchCategoryProducts.pending, (state) => {
        state.category = { info: null, items: [], status: 'loading' };
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => {
        state.category = {
          info: action.payload.category || null,
          items: action.payload.data || [],
          status: 'succeeded',
        };
      })
      .addCase(fetchCategoryProducts.rejected, (state) => {
        state.category.status = 'failed';
      })


      .addCase(fetchProduct.pending, (state) => {
        state.current = { item: null, status: 'loading' };
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.current = { item: action.payload || null, status: 'succeeded' };
      })
      .addCase(fetchProduct.rejected, (state) => {
        state.current.status = 'failed';
      });
  },
});

export default productsSlice.reducer;
