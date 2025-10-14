import { configureStore } from '@reduxjs/toolkit'
import tokenReducer from './tokenSlice'
import walletReducer from './walletSlice'

const store = configureStore({
  reducer: {
    tokens: tokenReducer,
    wallet: walletReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store
