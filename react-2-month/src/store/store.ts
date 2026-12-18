import { configureStore } from '@reduxjs/toolkit'
import { rtodo } from './rtodo'

export const store = configureStore({
  reducer: {
    [rtodo.reducerPath]: rtodo.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(rtodo.middleware),
})