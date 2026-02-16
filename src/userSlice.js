import { createSlice } from '@reduxjs/toolkit'; 

const initialState = {
  users: [
    { id: 1, name: 'Иван Иванов', email: 'ivan@example.com' },
    { id: 2, name: 'Мария Сидорова', email: 'maria@example.com' },
    { id: 3, name: 'Алексей Петров', email: 'alex@example.com' },
  ],
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {}, // Пока нам не нужно менять данные, оставляем пуст.
});

export default userSlice.reducer;