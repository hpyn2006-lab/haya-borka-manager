import "./main.css";
import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "#f5f5f5",
      minHeight: "100vh",
      color: "#222"
    }}>
      <header style={{
        background: "#171717",
        color: "#d6b56d",
        padding: "22px",
        fontSize: "22px",
        fontWeight: "bold"
      }}>
        Haya Borka Manager
        <div style={{fontSize: "12px", color: "white", marginTop: "6px"}}>
          Haya Borka House
        </div>
      </header>

      <main style={{padding: "18px"}}>
        <h2>ড্যাশবোর্ড</h2>
        <p>আপনার ব্যবসার হিসাব এক জায়গায়</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "12px"
        }}>
          {[
            ["মোট অর্ডার", "0"],
            ["ডেলিভারি", "0"],
            ["রিটার্ন", "0"],
            ["মোট বিক্রয়", "৳0"],
            ["ক্রয়মূল্য", "৳0"],
            ["নিট লাভ", "৳0"]
          ].map(([name, value]) => (
            <div key={name} style={{
              background: "white",
              padding: "18px",
              borderRadius: "12px",
              boxShadow: "0 2px 8px #ddd"
            }}>
              <div style={{fontSize: "13px", color: "#666"}}>{name}</div>
              <strong style={{fontSize: "22px"}}>{value}</strong>
            </div>
          ))}
        </div>

        <h3 style={{marginTop: "28px"}}>মেনু</h3>
        {[
          "নতুন অর্ডার",
          "WhatsApp অর্ডার",
          "কারখানার ক্রয় তালিকা",
          "সকল অর্ডার",
          "খরচের হিসাব",
          "রিপোর্ট"
        ].map(item => (
          <div key={item} style={{
            background: "white",
            padding: "16px",
            marginBottom: "10px",
            borderRadius: "10px"
          }}>
            {item} →
          </div>
        ))}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
