import { configureStore } from '@reduxjs/toolkit';
import navigationReducer from './slices/navigationSlice';
import homeReducer from './slices/homeSlice';
import catalogReducer from './slices/catalogSlice';
import formsReducer from './slices/formsSlice';

export const store = configureStore({
  reducer: {
    navigation: navigationReducer,
    home: homeReducer,
    catalog: catalogReducer,
    forms: formsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
