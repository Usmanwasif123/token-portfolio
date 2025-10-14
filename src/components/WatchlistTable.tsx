import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../redux/store";
import { updateHoldings } from "../redux/tokenSlice";
import { formatCurrency, formatPercent } from "../utils/formatters";
import { Sparklines, SparklinesLine } from "react-sparklines";
import { Ellipsis } from "lucide-react";

const tokenAvatars: Record<string, string> = {
  Bitcoin: "/images/tokens/bitcoin.png",
  Ethereum: "/images/tokens/ethereum.png",
  Solana: "/images/tokens/solana.png",
  Dogecoin: "/images/tokens/dogecoin.png",
  USDC: "/images/tokens/usdc.png",
  Stellar: "/images/tokens/stellar.png",
};

export default function WatchlistTable({ loading = false }: { loading?: boolean }) {
  const tokens = useSelector((s: RootState) => s.tokens.items);
  const dispatch = useDispatch();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newHoldings, setNewHoldings] = useState<number | null>(null);
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;
  const totalPages = Math.ceil(tokens.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentTokens = tokens.slice(startIndex, startIndex + itemsPerPage);

  if (loading)
    return <div className="bg-[#0e0e0e] rounded-2xl p-6 text-gray-400">Loading...</div>;
  if (!tokens.length)
    return (
      <div className="bg-[#0e0e0e] rounded-2xl p-6 text-gray-400">
        No tokens in watchlist. Add some.
      </div>
    );

  return (
    <div className="bg-[#0e0e0e] rounded-2xl mt-6 shadow-lg border border-[#1a1a1a] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-200">
          <thead className="text-xs text-gray-500 uppercase border-b border-[#222] bg-[#111]">
            <tr>
              <th className="text-left py-4 px-5 font-medium">Token</th>
              <th className="text-right py-4 px-5 font-medium">Price</th>
              <th className="text-right py-4 px-5 font-medium">24h %</th>
              <th className="text-center py-4 px-5 font-medium">Sparkline (7d)</th>
              <th className="text-right py-4 px-5 font-medium">Holdings</th>
              <th className="text-right py-4 px-5 font-medium">Value</th>
              <th className="text-right py-4 px-5"></th>
            </tr>
          </thead>

          <tbody>
            {currentTokens.map((t) => (
              <tr
                key={t.id}
                className="border-b border-[#1a1a1a] hover:bg-[#141414] transition-all"
              >
                {/* Token */}
                <td className="py-4 px-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={tokenAvatars[t.name] || t.image}
                      alt={t.symbol}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div className="truncate">
                      <div className="text-sm font-semibold text-gray-100 truncate">
                        {t.name}
                      </div>
                      <div className="text-xs text-gray-500 uppercase">
                        {t.symbol}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Price */}
                <td className="py-4 px-5 text-right font-semibold text-gray-100 whitespace-nowrap">
                  {formatCurrency(t.price)}
                </td>

                {/* 24h Change */}
                <td
                  className={`py-4 px-5 text-right font-semibold ${
                    t.priceChange24h >= 0 ? "text-[#39D353]" : "text-[#F85149]"
                  }`}
                >
                  {formatPercent(t.priceChange24h)}
                </td>

                {/* Sparkline */}
                <td className="py-4 text-center px-5">
                  <div className="w-24 mx-auto bg-[#1a1a1a] rounded-lg p-1">
                    <Sparklines data={t.sparkline || [0, 2, 1, 3, 2, 4, 3]} limit={7} height={30}>
                      <SparklinesLine
                        color={t.priceChange24h >= 0 ? "#39D353" : "#F85149"}
                      />
                    </Sparklines>
                  </div>
                </td>

                {/* Holdings */}
                <td className="py-4 px-5 text-right">
                  {editingId === t.id ? (
                    <div className="flex items-center justify-end gap-2">
                      <input
                        type="number"
                        value={(newHoldings ?? t.holdings) || 0}
                        onChange={(e) => setNewHoldings(Number(e.target.value))}
                        className="bg-[#0b0b0b] border border-[#39d353] focus:ring-0 px-3 py-1.5 rounded-lg w-24 text-right text-gray-200"
                      />
                      <button
                        onClick={() => {
                          dispatch(updateHoldings({ id: t.id, holdings: newHoldings || 0 }));
                          setEditingId(null);
                          setNewHoldings(null);
                        }}
                        className="bg-[#39d353] text-white text-xs px-3 py-1 rounded"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div
                      className="cursor-pointer text-gray-200"
                      onClick={() => {
                        setEditingId(t.id);
                        setNewHoldings(t.holdings || 0);
                      }}
                    >
                      {t.holdings || 0}
                    </div>
                  )}
                </td>

                {/* Value */}
                <td className="py-4 px-5 text-right font-semibold text-gray-100">
                  {formatCurrency((t.holdings || 0) * t.price)}
                </td>

                {/* Menu */}
                <td className="py-4 text-right px-5 relative">
                  <button
                    onClick={() => setMenuOpenId(menuOpenId === t.id ? null : t.id)}
                    className="text-gray-400 hover:text-gray-200"
                  >
                    <Ellipsis className="w-5 h-5" />
                  </button>
                  {menuOpenId === t.id && (
                    <div className="absolute right-4 top-10 bg-[#1b1b1b] border border-[#2a2a2a] rounded-md text-sm text-gray-300 w-36 shadow-lg z-10">
                      <button
                        onClick={() => {
                          setEditingId(t.id);
                          setNewHoldings(t.holdings || 0);
                          setMenuOpenId(null);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-[#222] inline-block"
                      > <svg className="inline-block mr-2" xmlns="http://www.w3.org/2000/svg" width="15" height="16" viewBox="0 0 15 16" fill="none"><path d="M2.83331 13.5556C2.83331 13.5556 6.03242 13.0507 6.8742 12.2089C7.71598 11.3671 13.3871 5.696 13.3871 5.696C14.1311 4.952 14.1311 3.74578 13.3871 3.00267C12.6431 2.25867 11.4369 2.25867 10.6938 3.00267C10.6938 3.00267 5.02265 8.67378 4.18087 9.51556C3.33909 10.3573 2.8342 13.5564 2.8342 13.5564L2.83331 13.5556Z" stroke="#A1A1AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.83332 2.44444H1.05554" stroke="#A1A1AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.27776 5.55556H1.05554" stroke="#A1A1AA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        Edit Holdings
                      </button>
                      <button
                        onClick={() => setMenuOpenId(null)}
                        className="w-full text-left px-4 py-2 hover:bg-[#222] text-red-400"
                      >
                        <svg className="inline-block mr-2" xmlns="http://www.w3.org/2000/svg" width="15" height="16" viewBox="0 0 15 16" fill="none"><g clip-path="url(#clip0_6580_872)"><path d="M1.94446 3.77778H13.0556" stroke="#FB7185" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 3.77778V2.44444C5.5 1.95378 5.89822 1.55556 6.38889 1.55556H8.61111C9.10178 1.55556 9.5 1.95378 9.5 2.44444V3.77778" stroke="#FB7185" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.7222 6V12.6667C11.7222 13.6489 10.9267 14.4444 9.94444 14.4444H5.05555C4.07333 14.4444 3.27777 13.6489 3.27777 12.6667V6" stroke="#FB7185" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.94446 7.77778V11.7778" stroke="#FB7185" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.05554 7.77778V11.7778" stroke="#FB7185" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="clip0_6580_872"><rect width="15" height="15" fill="white" transform="translate(0 0.5)"/></clipPath></defs></svg>
                        Remove
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between text-xs text-gray-500 p-4">
        <div>
          {startIndex + 1} - {Math.min(startIndex + itemsPerPage, tokens.length)} of{" "}
          {tokens.length} results
        </div>
        <div className="flex items-center gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className={`px-3 py-1 border border-[#2a2a2a] rounded-md hover:bg-[#1a1a1a] ${
              currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            Prev
          </button>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            className={`px-3 py-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-md hover:bg-[#222] ${
              currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
