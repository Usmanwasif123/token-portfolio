import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type WalletState = {
  address?: string
  connected: boolean
}

const initialState: WalletState = {
  address: undefined,
  connected: false
}

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    connect(state, action: PayloadAction<string>) {
      state.address = action.payload
      state.connected = true
    },
    disconnect(state) {
      state.address = undefined
      state.connected = false
    }
  }
})

export const { connect, disconnect } = walletSlice.actions
export default walletSlice.reducer
