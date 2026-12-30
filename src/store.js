import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice';

// Create a Redux store
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// Export the store
export default store;