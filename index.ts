import { configureStore } from '@reduxjs/toolkit';
import carouselReducer from './coursalSlice';
import contentReducer from './contentSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    carousel: carouselReducer,
    content: contentReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
