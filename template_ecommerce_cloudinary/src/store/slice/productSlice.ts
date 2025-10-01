import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Product } from "../../utils/types";
import axios from "axios";

const initialState = {
    products: [] as Product[],
};

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
    const response = await axios.get<Product[]>("http://localhost:8000/products");
    return response.data
});

export const addProduct = createAsyncThunk("products/add", async (product: Product) => {
    await axios.post("http://localhost:8000/products", product);
    return product;
})

export const deleteProduct = createAsyncThunk("products/delete", async (id: string) => {
    await axios.delete(`http://localhost:8000/products/${id}`);
    return id;
})

export const editProduct = createAsyncThunk("products/edit", async (product: Product) => {
    await axios.put(`http://localhost:8000/products/${product.id}`, product);
    return product;
});

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.products = action.payload;
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.products = [...state.products, action.payload];
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.products = state.products.filter(p => p.id !== action.payload);
            })
            .addCase(editProduct.fulfilled, (state, action) => {
                state.products = state.products.map(p => p.id === action.payload.id ? action.payload : p);
            });
    },
});

export default productSlice.reducer;