import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store'

export function usePersist(tokensKey = 'tp_tokens') {
  const tokens = useSelector((state: RootState) => state.tokens.items)
  useEffect(() => {
    try {
      localStorage.setItem(tokensKey, JSON.stringify(tokens))
    } catch (e) {
      console.warn('localStorage error', e)
    }
  }, [tokens, tokensKey])
}
