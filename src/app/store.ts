import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../feature/catalog/api/catalogApi';

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  totalItemsCount: number;
  totalPrice: number;
}

const initialState: CartState = {
  items: [],
  totalItemsCount: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    itemAdded(state, action: PayloadAction<CartItem>) {
      const existingItem = state.items.find((el) => el.id === action.payload.id);

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }

      state.totalItemsCount += action.payload.quantity;
      state.totalPrice += action.payload.quantity * action.payload.price;
    },
    itemDeleted(state, action: PayloadAction<Product['id']>) {
      const existingItem = state.items.find((el) => el.id === action.payload);

      if (!existingItem) return;

      state.items = state.items.filter((el) => el.id !== action.payload);
      state.totalItemsCount -= existingItem.quantity;
      state.totalPrice -= existingItem.quantity * existingItem.price;
    },
    itemQuantityChanged(state, action: PayloadAction<{ id: Product['id']; quantity: number }>) {
      const existingItem = state.items.find((el) => el.id === action.payload.id);

      if (!existingItem) return;

      existingItem.quantity = Math.max(1, action.payload.quantity);
      state.totalItemsCount = state.items.reduce((total, item) => total + item.quantity, 0);
      state.totalPrice = state.items.reduce((total, item) => total + item.quantity * item.price, 0);
    },
    clearCart(state) {
      state.items = [];
      state.totalItemsCount = 0;
      state.totalPrice = 0;
    },
  },
});

export const { itemAdded, itemDeleted, itemQuantityChanged, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
