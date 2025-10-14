import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Token = {
  id: string
  symbol: string
  name: string
  image?: string
  price: number
  priceChange24h: number
  sparkline?: number[]
  holdings: number
}

type TokenState = {
  items: Token[]
  lastUpdated?: string
}

const initialState: TokenState = {
  items: [],
  lastUpdated: undefined
}

const tokenSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    setTokens(state, action: PayloadAction<Token[]>) {
  state.items = action.payload.map(prev => ({
    ...prev,
    holdings: prev.holdings ?? 2 // if holdings doesn’t exist, default to 2
  }))
},
    addToken(state, action: PayloadAction<Token>) {
  const prev = action.payload
  state.items.push({
    ...prev,
    holdings: prev.holdings ?? 2 // default to 2 for testing
  })
},
    updateHoldings(state, action: PayloadAction<{id:string; holdings:number}>) {
      const t = state.items.find(x => x.id === action.payload.id)
      if (t) t.holdings = action.payload.holdings
    },
    setLastUpdated(state, action: PayloadAction<string>) {
      state.lastUpdated = action.payload
    },
    clearTokens(state) {
      state.items = []
    }
  }
})

export const { setTokens, addToken, updateHoldings, setLastUpdated, clearTokens } = tokenSlice.actions
export default tokenSlice.reducer
