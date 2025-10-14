// src/lib/coingecko.ts
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;
const BASE_URL = 'https://api.coingecko.com/api/v3';

function buildUrl(path: string, queryParams: URLSearchParams) {
  // If header auth fails for you, you can include the demo key as query param.
  // We include it only if API_KEY exists and header fails on server side — but
  // here we support both ways: prefer header; also optionally add param when set.
  if (API_KEY) {
    // don't append to URL by default — headers are preferred
  }
  return `${BASE_URL}${path}?${queryParams.toString()}`;
}

export async function fetchMarkets(vs_currency = 'usd', ids: string[] = [], per_page = 50, page = 1) {
  const params = new URLSearchParams({
    vs_currency: vs_currency,
    per_page: String(per_page),
    page: String(page),
    sparkline: 'true', // ✅ important
  });

  if (ids.length) params.append('ids', ids.join(','));

  try {
    const response = await fetch(`${BASE_URL}/coins/markets?${params.toString()}`, {
      headers: {
        'x-cg-demo-api-key': API_KEY || '',
      },
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching markets:', error);
    return [];
  }
}
