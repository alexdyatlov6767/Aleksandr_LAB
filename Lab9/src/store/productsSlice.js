import { createSlice } from "@reduxjs/toolkit";
import { removeProduct, upsertProduct, totalCost } from "../model.js";

// Редьюсеры Redux управляют массивом покупок.
const productsSlice = createSlice({
  name: "products",
  initialState: { items: [] },
  reducers: {
    productSaved(state, action) {
      const { id, fields } = action.payload;
      const result = upsertProduct(state.items, id, fields);
      if (Object.keys(result.errors).length === 0) {
        state.items = result.products;
      }
    },
    productRemoved(state, action) {
      state.items = removeProduct(state.items, action.payload);
    }
  }
});

export const { productSaved, productRemoved } = productsSlice.actions;
export const selectProducts = state => state.products.items;

// Итоговая стоимость — производное значение, отдельно не сохраняется.
export const selectTotal = state => totalCost(state.products.items);
export default productsSlice.reducer;
