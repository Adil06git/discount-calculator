
import React, { useState } from "react";

export default function App() {
  const [amount, setAmount] = useState("");
  const [discount, setDiscount] = useState("");
  const [result, setResult] = useState({ newPrice: 0, saved: 0, diff: 0 });

  
  const formatINR = (num) => {
    const n = Number(num || 0);
    const frac = Math.abs(n % 1) > 0 ? 2 : 0;
    return "₹ " + n.toLocaleString("en-IN", { minimumFractionDigits: frac, maximumFractionDigits: 2 });
  };

  const calculate = () => {
    const a = parseFloat(amount);
    const d = parseFloat(discount);

    if (Number.isNaN(a) || a < 0) {
      alert("Please enter a valid amount (>= 0).");
      return;
    }
    if (Number.isNaN(d) || d < 0 || d > 100) {
      alert("Please enter a valid discount % (0 - 100).");
      return;
    }

    const saved = (a * d) / 100;
    const newPrice = a - saved;
    const diff = a - newPrice;

    setResult({ newPrice, saved, diff });
  };

  const resetAll = () => {
    setAmount("");
    setDiscount("");
    setResult({ newPrice: 0, saved: 0, diff: 0 });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#2b8acb", padding: 22, fontFamily: "Inter, Roboto, Arial, sans-serif" }}>
      <header style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center", color: "#06252f" }}>
        <h1 style={{ fontSize: 34, fontWeight: 800, margin: 0 }}>DISCOUNT CALCULATOR</h1>
        <div style={{ fontStyle: "italic", color: "rgba(0,0,0,0.35)", marginTop: 6 }}>
          "Calculate your savings in seconds! The ultimate discount calculator at your fingertips."
        </div>
      </header>

      <main style={{ maxWidth: 1200, margin: "20px auto 0", background: "#fff", borderRadius: 12, padding: 28, boxShadow: "0 8px 28px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", gap: 36, alignItems: "stretch", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 60%", minWidth: 460, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: "100%", borderRadius: 12, border: "3px solid #2b93d1", padding: "48px 36px", textAlign: "center", background: "#fff" }}>
              <img src="https://cdn.dribbble.com/userupload/24984670/file/original-ab054b7dd96ca609a8b074660f049d76.gif" alt="discount" style={{ width: 120, height: 120, objectFit: "contain", marginBottom: 18 }} />
              <div style={{ fontSize: 28, fontWeight: 700 }}>Amount Paid</div>
              <div style={{ color: "#284955", fontSize: 20, marginTop: 8 }}>New Price</div>
              <div style={{ fontSize: 34, fontWeight: 700, marginBottom: 18 }}>{formatINR(result.newPrice)}</div>

              <div style={{ display: "flex", justifyContent: "center", gap: 60, marginTop: 18 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: "#314f5b", fontWeight: 600, marginBottom: 6 }}>Amount Saved</div>
                  <div style={{ fontSize: 26, fontWeight: 700 }}>{formatINR(result.saved)}</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: "#314f5b", fontWeight: 600, marginBottom: 6 }}>Price Difference</div>
                  <div style={{ fontSize: 26, fontWeight: 700 }}>{formatINR(result.diff)}</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ flex: "1 1 36%", minWidth: 300, display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: 320, paddingLeft: 2, paddingRight: 2 }}>
              <img src="https://images.pexels.com/photos/5650026/pexels-photo-5650026.jpeg?cs=srgb&dl=pexels-karola-g-5650026.jpg&fm=jpg" alt="promo" style={{ display: "block", margin: "0 auto 14px", width: 220, height: 220, objectFit: "cover" }} />
              <div style={{ margin: "12px 0" }}>
                <label style={{ display: "block", fontWeight: 700, color: "#233c45", textAlign: "center", marginBottom: 8 }}>Amount(₹)</label>
                <input
                  id="amount"
                  type=""
                  placeholder="Enter Amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") calculate(); }}
                  style={{ width: "100%", padding: 12, borderRadius: 6, border: "1px solid #cfd8dc", outline: "none", fontSize: 14 }}
                />
              </div>

              <div style={{ margin: "12px 0" }}>
                <label style={{ display: "block", fontWeight: 700, color: "#233c45", textAlign: "center", marginBottom: 8 }}>Discount(%)</label>
                <input
                  id="discount"
                  type=""
                  placeholder="Enter Discount"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") calculate(); }}
                  style={{ width: "100%", padding: 12, borderRadius: 6, border: "1px solid #cfd8dc", outline: "none", fontSize: 14 }}
                />
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 18, justifyContent: "center" }}>
                <button onClick={calculate} style={{ padding: "12px 18px", borderRadius: 8, border: "none", fontWeight: 800, letterSpacing: 0.6, cursor: "pointer", boxShadow: "0 8px 14px rgba(20,40,60,0.18)", background: "#213a4a", color: "#fff" }}>
                  CALCULATE
                </button>
                <button onClick={resetAll} style={{ padding: "12px 18px", borderRadius: 8, border: "2px solid rgba(33,58,74,0.12)", fontWeight: 800, boxShadow: "0 6px 10px rgba(33,58,74,0.12)", background: "#fff", color: "#213a4a" }}>
                  RESET
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
