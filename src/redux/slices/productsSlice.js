import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productsAPI } from '../../services/api';
import { PRODUCTS_PER_PAGE } from '../../utils/constants';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ page = 0, category = null }, { rejectWithValue }) => {
    try {
      const skip = page * PRODUCTS_PER_PAGE;

      const response = category
        ? await productsAPI.getProductsByCategory(category, PRODUCTS_PER_PAGE, skip)
        : await productsAPI.getAllProducts(PRODUCTS_PER_PAGE, skip);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || 'Failed to fetch products'
      );
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productsAPI.getCategories();
      return response.data || [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data || 'Failed to fetch categories'
      );
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    categories: [],
    total: 0,
    currentPage: 0,
    selectedCategory: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.currentPage = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;

        // ✅ HANDLE BOTH API RESPONSE SHAPES
        if (Array.isArray(action.payload)) {
          state.items = action.payload;
          state.total = action.payload.length;
        } else {
          state.items = action.payload.products || [];
          state.total = action.payload.total || 0;
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload || [];
      });
  },
});

export const { setPage, setCategory } = productsSlice.actions;
export default productsSlice.reducer;
