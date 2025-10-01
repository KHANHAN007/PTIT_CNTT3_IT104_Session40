import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Category } from "../../utils/types";
import axios from "axios";

const initialState = {
    categories: [] as Category[],
}

export const fetchCategories = createAsyncThunk("categories/fetch", async () => {
    try {
        const res = await axios.get<Category[]>("http://localhost:8000/categories");
        return res.data;
    }
    catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
});

export const addCategory = createAsyncThunk("categories/add", async (category: Category) => {
    await axios.post("http://localhost:8000/categories", category);
    return category;
})

export const deleteCategory = createAsyncThunk("categories/delete", async (id: string) => {
    await axios.delete(`http://localhost:8000/categories/${id}`);
    return id;
})

export const editCategory = createAsyncThunk("categories/edit", async (category: Category) => {
    try {
        console.log("Editing category in thunk:", category);
        const response = await axios.put(`http://localhost:8000/categories/${category.id}`, category);
        return response.data;
    } catch (error) {
        console.error("Error editing category:", error);
        throw error;
    }
});


const categorySlice = createSlice({
    name: "category",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
            })

            .addCase(addCategory.fulfilled, (state, action) => {
                state.categories = [...state.categories, action.payload];
            })

            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.categories = state.categories.filter(c => c.id !== action.payload);
            })

            .addCase(editCategory.fulfilled, (state, action) => {
                state.categories = state.categories.map(c => c.id === action.payload.id ? action.payload : c);
            });
    },
});

export default categorySlice.reducer;
