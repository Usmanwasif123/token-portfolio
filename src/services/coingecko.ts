import axios from 'axios'

const API = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
  timeout: 10000
})

export async function searchTokens(query: string, page = 1) {
  // CoinGecko /search only, then fetch markets for selected ids as needed.
  const res = await API.get('/search', { params: { query }})
  return res.data
}

export async function fetchMarkets(vs_currency = 'usd', ids: string[] = [], per_page = 50, page = 1) {
  const params: any = { vs_currency, per_page, page, sparkline: true }
  if (ids.length) params.ids = ids.join(',')
  const res = await API.get('/coins/markets', { params })
  return res.data
}
