export const formatCurrency = (n: number) => {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export const formatPercent = (n: number) => {
  const sign = n >= 0 ? '+' : ''
  return `${sign}${n.toFixed(2)}%`
}
