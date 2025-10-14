import React, { useEffect, useState } from "react";
import { searchTokens, fetchMarkets } from "../services/coingecko";
import { useDispatch, useSelector } from "react-redux";
import { addToken } from "../redux/tokenSlice";
import { RootState } from "../redux/store";
import { Star, Check } from "lucide-react";

export default function AddTokenModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const tokens = useSelector((s: RootState) => s.tokens.items);
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) {
      setQuery("");
      setResults([]);
      setSelected({});
    }
  }, [open]);

  async function doSearch(q: string) {
    if (!q) return;
    setLoading(true);
    try {
      const r = await searchTokens(q);
      setResults(r.coins || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function addSelected() {
    const ids = Object.keys(selected).filter((k) => selected[k]);
    if (!ids.length) return;
    setLoading(true);
    try {
      const market = await fetchMarkets("usd", ids, 50, 1);
      market.forEach((d: any) => {
        const prev = tokens.find((t: any) => t.id === d.id);
        dispatch(
          addToken({
            id: d.id,
            symbol: d.symbol,
            name: d.name,
            image: d.image,
            price: d.current_price,
            priceChange24h: d.price_change_percentage_24h,
            sparkline: d.sparkline_in_7d?.price || [],
            holdings: prev ? prev.holdings : 0,
          })
        );
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      onClose();
    }
  }

  if (!open) return null;
  const hasSelection = Object.values(selected).some(Boolean);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-[#151515] w-[90%] sm:w-[420px] rounded-xl shadow-2xl overflow-hidden border border-[#1a1a1a]">
        {/* Search Input */}
        <div className="p-3 border-b border-[#1f1f1f]">
          <input
            type="text"
            placeholder="Search tokens (e.g., ETH, SOL)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && doSearch(query)}
            className="w-full bg-[#0f0f0f] text-gray-200 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-green-500 placeholder-gray-500"
          />
        </div>

        {/* Body */}
        <div className="max-h-[420px] overflow-y-auto">
          <div className="text-gray-500 text-sm font-medium px-4 pt-4 pb-2">
            Trending
          </div>

          {loading && (
            <div className="p-4 text-center text-gray-400">Loading…</div>
          )}
          {!loading && results.length === 0 && (
            <div className="p-4 text-center text-gray-500">No results</div>
          )}

          <ul>
            {results.map((r) => {
              const isSelected = !!selected[r.id];
              return (
                <li
                  key={r.id}
                  onClick={() =>
                    setSelected((s) => ({
                      ...s,
                      [r.id]: !isSelected,
                    }))
                  }
                  className={`flex items-center justify-between py-2.5 px-4 transition-colors rounded-lg mx-2 mb-1 cursor-pointer ${
                    isSelected ? "bg-[#132a13]" : "hover:bg-[#1a1a1a]"
                  }`}
                >
                  {/* Token Info */}
                  <div className="flex items-center gap-3">
                    <img
                      src={r.thumb}
                      alt={r.symbol}
                      className="w-8 h-8 rounded-md"
                    />
                    <div>
                      <div className="text-sm text-gray-100 font-medium">
                        {r.name}
                      </div>
                      <div className="text-xs text-gray-500 uppercase">
                        {r.symbol}
                      </div>
                    </div>
                  </div>

                  {/* Right Side */}
                      <div className="flex items-center gap-3">
                        {isSelected && (
                          <Star className="w-4 h-4 text-[#39d353] fill-[#39d353]" />
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelected((s) => ({
                              ...s,
                              [r.id]: !isSelected,
                            }));
                          }}
                          className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                            isSelected
                              ? "bg-[#39d353] border border-[#39d353]"
                              : "border border-gray-600 bg-transparent hover:border-gray-400"
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                        </button>
                      </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer */}
        <div className="p-4 flex justify-end bg-[#0f0f0f] border-t border-[#1f1f1f]">
          <button
            onClick={addSelected}
            disabled={!hasSelection || loading}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              hasSelection
                ? "bg-[#39d353] text-black hover:bg-[#2ecc71]"
                : "bg-[#1a1a1a] text-gray-500 cursor-not-allowed"
            }`}
          >
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
}
