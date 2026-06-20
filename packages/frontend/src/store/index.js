import { configureStore } from '@reduxjs/toolkit';
import { loggerMiddleware } from './middleware/logger';
import authReducer from './slices/authSlice';
import tasksReducer from './slices/taskSlice';
import boardsReducer from './slices/boardSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer,
    boards: boardsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
  devTools: process.env.NODE_ENV !== 'production',
});
