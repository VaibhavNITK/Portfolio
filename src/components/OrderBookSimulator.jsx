import { useState, useEffect } from "react";

const OrderBookSimulator = () => {
  const [bids, setBids] = useState([
    { price: 150.25, size: 450, total: 450 },
    { price: 150.20, size: 300, total: 750 },
    { price: 150.15, size: 600, total: 1350 },
    { price: 150.10, size: 250, total: 1600 },
  ]);

  const [asks, setAsks] = useState([
    { price: 150.30, size: 200, total: 200 },
    { price: 150.35, size: 500, total: 700 },
    { price: 150.40, size: 400, total: 1100 },
    { price: 150.45, size: 850, total: 1950 },
  ]);

  const [tradeLogs, setTradeLogs] = useState([
    { time: "12:00:01.004", side: "BUY", price: 150.30, size: 100, latency: "85 ns" },
    { time: "12:00:01.018", side: "SELL", price: 150.25, size: 150, latency: "92 ns" },
  ]);

  const [side, setSide] = useState("BUY");
  const [price, setPrice] = useState("150.30");
  const [size, setSize] = useState("100");
  const [lastMatchLatency, setLastMatchLatency] = useState(null);

  const handleExecuteTrade = (e) => {
    e.preventDefault();
    const p = parseFloat(price);
    const s = parseInt(size, 10);
    if (isNaN(p) || isNaN(s) || s <= 0) return;

    const mockLatency = (Math.random() * 40 + 45).toFixed(0); // 45ns to 85ns
    const timeStr = new Date().toISOString().split("T")[1].slice(0, 12);

    const newLog = {
      time: timeStr,
      side,
      price: p,
      size: s,
      latency: `${mockLatency} ns`,
    };

    setTradeLogs((prev) => [newLog, ...prev.slice(0, 5)]);
    setLastMatchLatency(`${mockLatency} ns`);

    if (side === "BUY") {
      setBids((prev) =>
        [...prev, { price: p, size: s, total: s }].sort((a, b) => b.price - a.price)
      );
    } else {
      setAsks((prev) =>
        [...prev, { price: p, size: s, total: s }].sort((a, b) => a.price - b.price)
      );
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-2xl overflow-hidden font-mono text-xs">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6 border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-500/20 text-blue-400 border border-blue-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            C++ High-Frequency Order Engine
          </div>
          <h3 className="text-lg font-extrabold text-white font-sans mt-1">
            Live Market Depth & Execution Simulator
          </h3>
        </div>

        {lastMatchLatency && (
          <div className="bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-2">
            <span>⚡ Last Match Latency:</span>
            <span className="text-emerald-400 font-extrabold">{lastMatchLatency}</span>
          </div>
        )}
      </div>

      {/* Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Book Depth */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80">
          {/* BIDS Column */}
          <div>
            <div className="text-[10px] font-extrabold text-emerald-400 uppercase border-b border-slate-800 pb-1 mb-2 flex justify-between">
              <span>Bids (BUY)</span>
              <span>Qty</span>
            </div>
            <div className="space-y-1">
              {bids.slice(0, 4).map((b, idx) => (
                <div key={idx} className="flex justify-between items-center text-[11px] hover:bg-emerald-950/40 px-1.5 py-0.5 rounded transition-colors">
                  <span className="text-emerald-400 font-bold">${b.price.toFixed(2)}</span>
                  <span className="text-slate-300">{b.size}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ASKS Column */}
          <div>
            <div className="text-[10px] font-extrabold text-rose-400 uppercase border-b border-slate-800 pb-1 mb-2 flex justify-between">
              <span>Asks (SELL)</span>
              <span>Qty</span>
            </div>
            <div className="space-y-1">
              {asks.slice(0, 4).map((a, idx) => (
                <div key={idx} className="flex justify-between items-center text-[11px] hover:bg-rose-950/40 px-1.5 py-0.5 rounded transition-colors">
                  <span className="text-rose-400 font-bold">${a.price.toFixed(2)}</span>
                  <span className="text-slate-300">{a.size}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trade Execution Controls */}
        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
          <form onSubmit={handleExecuteTrade} className="space-y-3">
            <div className="text-xs font-bold text-slate-300 font-sans border-b border-slate-800 pb-1">
              Submit Limit Order
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSide("BUY")}
                className={`py-1.5 rounded-lg font-bold text-xs transition-all ${
                  side === "BUY"
                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30"
                    : "bg-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                BUY
              </button>
              <button
                type="button"
                onClick={() => setSide("SELL")}
                className={`py-1.5 rounded-lg font-bold text-xs transition-all ${
                  side === "SELL"
                    ? "bg-rose-600 text-white shadow-lg shadow-rose-600/30"
                    : "bg-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                SELL
              </button>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 font-bold block mb-1">Limit Price ($)</label>
              <input
                type="number"
                step="0.05"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-bold focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 font-bold block mb-1">Quantity (Units)</label>
              <input
                type="number"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-bold focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl font-extrabold text-xs bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/25 transition-all font-sans"
            >
              ⚡ Execute Matching Engine
            </button>
          </form>
        </div>
      </div>

      {/* Execution Audit Trail */}
      <div className="mt-4 pt-3 border-t border-slate-800">
        <div className="text-[10px] font-extrabold text-slate-400 uppercase mb-2">
          Sub-Microsecond Execution Audit Trail
        </div>
        <div className="space-y-1">
          {tradeLogs.map((log, i) => (
            <div key={i} className="flex justify-between items-center text-[11px] text-slate-300 bg-slate-950/40 px-2 py-1 rounded">
              <span className="text-slate-500">{log.time}</span>
              <span className={log.side === "BUY" ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                {log.side} {log.size} @ ${log.price.toFixed(2)}
              </span>
              <span className="text-blue-400 font-extrabold">{log.latency}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderBookSimulator;
