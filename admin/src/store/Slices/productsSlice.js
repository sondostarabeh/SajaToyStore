// client/src/store/Slices/productsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProducts, addProduct, updateProductApi, deleteProductApi } from "../../api/productsapi";

export const getProductsThunk = createAsyncThunk(
  "products/getProducts",
  async (_, thunkAPI) => {
    try {
      const data = await fetchProducts();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addProductThunk = createAsyncThunk(
  "products/addProduct",
  async ({ productData, token }, thunkAPI) => {
    try {
      const data = await addProduct(productData, token);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateProductThunk = createAsyncThunk(
  "products/updateProduct",
  async ({ id, updatedData, token }, thunkAPI) => {
    try {
      const data = await updateProductApi(id, updatedData, token);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteProductThunk = createAsyncThunk(
  "products/deleteProduct",
  async ({ id, token }, thunkAPI) => {
    try {
      const data = await deleteProductApi(id, token);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: ["aaa","bbb"],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProductsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(getProductsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addProductThunk.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(addProductThunk.rejected, (state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })
        // טיפול במקרה של הצלחה ב-addProductThunk
      .addCase(addProductThunk.fulfilled,(state,action)=>{
        state.loading=false;
        state.items=action.payload;

      })
      // ניתן להוסיף טיפול ב-add/update/delete אם רוצים
  },
});

export default productsSlice.reducer;
