import { configureStore } from '@reduxjs/toolkit'
import { todoSlice } from './toDoSlice'






export const store = configureStore({
  reducer: {
    redux:todoSlice
  },
})