import { configureStore } from '@reduxjs/toolkit'; // 
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    userList: userReducer, // Регистрируем наш редюсер под ключом userList
  },
});