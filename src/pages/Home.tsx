import React, { useEffect, useState } from 'react' 
import { useDispatch, useSelector } from 'react-redux'
import { setTokens, setLastUpdated } from '../redux/tokenSlice'
import { RootState } from '../redux/store'
import { fetchMarkets } from '../../lib/coingecko'
import PortfolioCard from '../components/PortfolioCard'
import WatchlistTable from '../components/WatchlistTable'
import AddTokenModal from '../components/AddTokenModal'
import WalletConnectButton from '../components/WalletConnectButton'
import { usePersist } from '../hooks/useLocalStorage'

export default function Home() {
  const dispatch = useDispatch()
  const tokens = useSelector((s: RootState) => s.tokens.items)
  usePersist()

  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem('tp_tokens')
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        if (parsed && parsed.length) dispatch(setTokens(parsed))
      } catch (e) {}
    }
    refreshPrices()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function refreshPrices() {
    setLoading(true)
    try {
      const ids: string[] = tokens.map((t: any) => t.id)
      const data = await fetchMarkets('usd', ids, 50, 1)
      const mapped = data.map((d: any) => {
  const prev = tokens.find((t: any) => t.id === d.id);
  return {
    id: d.id,
    symbol: d.symbol,
    name: d.name,
    image: d.image,
    price: d.current_price,
    priceChange24h: d.price_change_percentage_24h,
    sparkline: d.sparkline_in_7d?.price || [],
    holdings: prev ? prev.holdings || 2 : 2 // ✅ test value
  };
});
      dispatch(setTokens(mapped))
      dispatch(setLastUpdated(new Date().toISOString()))
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-[1280px] mx-auto">
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
  >
    <rect width="28" height="28" rx="8" fill="#A9E851" />
    <path d="M6 6L19 9.5L22 22H6V6Z" fill="#18181B" />
  </svg>
  <h1 className="text-xl md:text-2xl font-semibold">Token Portfolio</h1>
</div>
        <div className="flex items-center gap-3">
          
          <WalletConnectButton />
        </div>
      </header>

      <main className="space-y-6">
        <PortfolioCard />
        <div className="flex justify-between items-center gap-2">
          <h3 className="text-2xl font-semibold fs-24 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10.0002 16.1542L5.15851 19.0708C4.94462 19.2069 4.72101 19.2653 4.48768 19.2458C4.25435 19.2264 4.05018 19.1486 3.87518 19.0125C3.70018 18.8764 3.56407 18.7063 3.46685 18.5021C3.36962 18.2979 3.35018 18.0694 3.40851 17.8167L4.69185 12.3042L0.404347 8.6C0.209902 8.425 0.0883747 8.2257 0.0397636 8.00209C-0.00884749 7.77848 0.00573584 7.55973 0.0835136 7.34584C0.161291 7.13195 0.277958 6.95695 0.433514 6.82084C0.589069 6.68473 0.802958 6.59723 1.07518 6.55834L6.73351 6.0625L8.92101 0.870837C9.01824 0.637504 9.16893 0.462504 9.3731 0.345837C9.57726 0.229171 9.78629 0.170837 10.0002 0.170837C10.2141 0.170837 10.4231 0.229171 10.6273 0.345837C10.8314 0.462504 10.9821 0.637504 11.0793 0.870837L13.2668 6.0625L18.9252 6.55834C19.1974 6.59723 19.4113 6.68473 19.5668 6.82084C19.7224 6.95695 19.8391 7.13195 19.9168 7.34584C19.9946 7.55973 20.0092 7.77848 19.9606 8.00209C19.912 8.2257 19.7905 8.425 19.596 8.6L15.3085 12.3042L16.5918 17.8167C16.6502 18.0694 16.6307 18.2979 16.5335 18.5021C16.4363 18.7063 16.3002 18.8764 16.1252 19.0125C15.9502 19.1486 15.746 19.2264 15.5127 19.2458C15.2793 19.2653 15.0557 19.2069 14.8418 19.0708L10.0002 16.1542Z" fill="#A9E851"/></svg>
            Watchlist
          </h3>

          <div className="flex items-center gap-2">
            <button
            onClick={refreshPrices}
            className="flex items-center gap-1 refresh-btn px-3 py-1 rounded text-sm border border-[#2a2a2a]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="10"
              viewBox="0 0 15 10"
              fill="none"
            >
              <path
                d="M7.53125 10C6.13542 10 4.94792 9.51562 3.96875 8.54688C2.98958 7.57812 2.5 6.39583 2.5 5V4.89062L1.5 5.89062L0.625 5.01563L3.125 2.51562L5.625 5.01563L4.75 5.89062L3.75 4.89062V5C3.75 6.04167 4.11719 6.92708 4.85156 7.65625C5.58594 8.38542 6.47917 8.75 7.53125 8.75C7.80208 8.75 8.06771 8.71875 8.32812 8.65625C8.58854 8.59375 8.84375 8.5 9.09375 8.375L10.0312 9.3125C9.63542 9.54167 9.22917 9.71354 8.8125 9.82812C8.39583 9.94271 7.96875 10 7.53125 10ZM11.875 7.48438L9.375 4.98438L10.25 4.10938L11.25 5.10938V5C11.25 3.95833 10.8828 3.07292 10.1484 2.34375C9.41406 1.61458 8.52083 1.25 7.46875 1.25C7.19792 1.25 6.93229 1.28125 6.67188 1.34375C6.41146 1.40625 6.15625 1.5 5.90625 1.625L4.96875 0.6875C5.36458 0.458333 5.77083 0.286458 6.1875 0.171875C6.60417 0.0572917 7.03125 0 7.46875 0C8.86458 0 10.0521 0.484375 11.0312 1.45312C12.0104 2.42188 12.5 3.60417 12.5 5V5.10938L13.5 4.10938L14.375 4.98438L11.875 7.48438Z"
                fill="#A1A1AA"
              />
            </svg>
            <span className="hidden sm:inline">Refresh Prices</span>
          </button>


            <button
              onClick={() => setModalOpen(true)}
              className="bg-[#39d353] px-3 py-1 rounded text-sm border border-[#2a2a2a] text-[#000]"
            >
              + Add Token
            </button>
          </div>
        </div>

        <WatchlistTable loading={loading} />
      </main>

      <AddTokenModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
