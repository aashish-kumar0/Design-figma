"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Heart, Star, Trash2, Bell, BellOff, ExternalLink, TrendingDown,
  TrendingUp, ShoppingBag, Filter, ArrowUpDown, Check, AlertCircle,
  Package, Clock, ChevronRight, MoreHorizontal, Share2, ArrowRight
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════════
   MOCK WISHLIST DATA
   ═══════════════════════════════════════════════════════════════════════════════ */

const WISHLIST_ITEMS = [
  {
    id: "sony-earbuds", name: "WF-1000XM5 Earbuds", brand: "SONY", category: "Electronics",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=300&h=300&fit=crop",
    score: 9.3, price: 19990, originalPrice: 24990, addedDate: "May 28, 2026",
    priceAlert: true, alertPrice: 18000, priceDirection: "down", priceChange: "-₹1,500",
    platforms: ["Amazon", "Flipkart", "Croma"],
    note: "Wait for Amazon Prime Day pricing",
  },
  {
    id: "minimalist-sunscreen", name: "Mineral Sunscreen SPF 50", brand: "MINIMALIST", category: "Skincare",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop",
    score: 9.1, price: 299, originalPrice: 450, addedDate: "Jun 2, 2026",
    priceAlert: false, alertPrice: null, priceDirection: "down", priceChange: "-₹30",
    platforms: ["Amazon", "Nykaa"],
    note: null,
  },
  {
    id: "cetaphil-moisturizer", name: "Moisturizing Cream 250ml", brand: "CETAPHIL", category: "Skincare",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=300&h=300&fit=crop",
    score: 8.4, price: 625, originalPrice: 899, addedDate: "Jun 5, 2026",
    priceAlert: true, alertPrice: 550, priceDirection: "up", priceChange: "+₹25",
    platforms: ["Amazon", "Nykaa", "Flipkart"],
    note: "Restock in August",
  },
  {
    id: "quaker-oats", name: "Premium Whole Grain Oats", brand: "QUAKER", category: "Food",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300&h=300&fit=crop",
    score: 8.9, price: 175, originalPrice: 220, addedDate: "Jun 8, 2026",
    priceAlert: true, alertPrice: 160, priceDirection: "stable", priceChange: "No change",
    platforms: ["Amazon", "Flipkart", "BigBasket"],
    note: null,
  },
];

/* ═══════════════════════════════════════════════════════════════════════════════
   WISHLIST PAGE
   ═══════════════════════════════════════════════════════════════════════════════ */

export default function WishlistPage() {
  const [items, setItems] = useState(WISHLIST_ITEMS);
  const [selectedIds, setSelectedIds] = useState([]);

  function toggleSelect(id) {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  function removeItem(id) {
    setItems(prev => prev.filter(i => i.id !== id));
    setSelectedIds(prev => prev.filter(x => x !== id));
  }

  function toggleAlert(id) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, priceAlert: !i.priceAlert } : i));
  }

  const allSelected = selectedIds.length === items.length;
  const priceAlertCount = items.filter(i => i.priceAlert).length;

  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg-page)", minHeight: "100vh" }}>
        {/* Header */}
        <div style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border-default)", padding: "28px 0" }}>
          <div className="section">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <Link href="/" style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
              <span style={{ color: "var(--text-muted)", fontSize: 11 }}>›</span>
              <span style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>Wishlist</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16 }}>
              <div>
                <h1 style={{ fontFamily: "var(--font-body)", fontSize: 26, fontWeight: 600, letterSpacing: "-0.015em", marginBottom: 4 }}>
                  My Wishlist
                </h1>
                <p style={{ fontSize: 14, color: "var(--text-muted)", margin: 0 }}>
                  {items.length} items · {priceAlertCount} price alerts active
                </p>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn-ghost" style={{ fontSize: 13, height: 38, padding: "0 16px" }}>
                  <Share2 size={14} /> Share List
                </button>
                {selectedIds.length > 0 && (
                  <Link href="/compare" className="btn-primary" style={{ fontSize: 13, height: 38, padding: "0 20px", textDecoration: "none" }}>
                    Compare {selectedIds.length} Items
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Summary stats */}
        <div className="section" style={{ paddingTop: 24 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 28 }}>
            {[
              { icon: Heart, label: "Total Items", value: items.length, color: "#DC4B4B" },
              { icon: Bell, label: "Active Alerts", value: priceAlertCount, color: "var(--score-mid)" },
              { icon: TrendingDown, label: "Price Drops", value: items.filter(i => i.priceDirection === "down").length, color: "var(--score-high)" },
              { icon: Package, label: "Categories", value: [...new Set(items.map(i => i.category))].length, color: "var(--accent-primary)" },
            ].map(stat => (
              <div key={stat.label} style={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-md)", padding: "16px 20px",
                display: "flex", alignItems: "center", gap: 14,
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "var(--radius-sm)",
                  background: `${stat.color}12`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <stat.icon size={18} color={stat.color} />
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "var(--font-ui)", color: "var(--text-primary)" }}>{stat.value}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Select all bar */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "10px 16px", background: "var(--bg-surface)",
            border: "1px solid var(--border-default)", borderRadius: "var(--radius-sm) var(--radius-sm) 0 0",
            borderBottom: "none",
          }}>
            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 13, color: "var(--text-secondary)" }}>
              <div style={{
                width: 18, height: 18, borderRadius: 4,
                border: `1.5px solid ${allSelected ? "var(--accent-primary)" : "var(--border-strong)"}`,
                background: allSelected ? "var(--accent-primary)" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {allSelected && <Check size={12} color="white" strokeWidth={3} />}
              </div>
              <input type="checkbox" checked={allSelected} onChange={() => setSelectedIds(allSelected ? [] : items.map(i => i.id))} style={{ display: "none" }} />
              Select all for comparison
            </label>
            {selectedIds.length > 0 && (
              <button onClick={() => selectedIds.forEach(removeItem)} style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: 12, color: "#DC4B4B", fontWeight: 500,
                display: "flex", alignItems: "center", gap: 4,
              }}>
                <Trash2 size={13} /> Remove selected
              </button>
            )}
          </div>

          {/* Items */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {items.map((item, i) => {
              const selected = selectedIds.includes(item.id);
              return (
                <div key={item.id} style={{
                  background: selected ? "var(--accent-lighter)" : "var(--bg-surface)",
                  border: `1px solid ${selected ? "var(--accent-border)" : "var(--border-default)"}`,
                  borderTop: i > 0 ? "none" : undefined,
                  borderRadius: i === items.length - 1 ? "0 0 var(--radius-sm) var(--radius-sm)" : "0",
                  padding: "18px 18px",
                  display: "flex", alignItems: "center", gap: 16,
                  transition: "var(--ease-default)",
                }}>
                  {/* Checkbox */}
                  <div onClick={() => toggleSelect(item.id)} style={{
                    width: 18, height: 18, borderRadius: 4, cursor: "pointer",
                    border: `1.5px solid ${selected ? "var(--accent-primary)" : "var(--border-strong)"}`,
                    background: selected ? "var(--accent-primary)" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    {selected && <Check size={12} color="white" strokeWidth={3} />}
                  </div>

                  {/* Image */}
                  <Link href={`/product/${item.id}`} style={{ flexShrink: 0 }}>
                    <div style={{
                      width: 72, height: 72, background: "var(--bg-muted)",
                      borderRadius: "var(--radius-xs)", display: "flex",
                      alignItems: "center", justifyContent: "center", padding: 10,
                    }}>
                      <img src={item.image} alt={item.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                    </div>
                  </Link>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 10, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                          {item.brand} · {item.category}
                        </div>
                        <Link href={`/product/${item.id}`} style={{ fontSize: 15, fontWeight: 500, color: "var(--text-primary)", textDecoration: "none" }}>
                          {item.name}
                        </Link>
                      </div>
                      <span style={{
                        fontSize: 15, fontWeight: 700, fontFamily: "var(--font-ui)",
                        color: item.score >= 8 ? "var(--score-high)" : "var(--score-mid)",
                        background: item.score >= 8 ? "var(--accent-light)" : "var(--status-caution-bg)",
                        padding: "3px 10px", borderRadius: "var(--radius-xs)",
                      }}>{item.score}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 6 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                        <span style={{ fontSize: 18, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-primary)" }}>₹{item.price.toLocaleString("en-IN")}</span>
                        <span style={{ fontSize: 12, color: "var(--text-muted)", textDecoration: "line-through" }}>₹{item.originalPrice.toLocaleString("en-IN")}</span>
                      </div>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 4,
                        fontSize: 12, fontWeight: 600, fontFamily: "var(--font-ui)",
                        color: item.priceDirection === "down" ? "var(--score-high)" : item.priceDirection === "up" ? "var(--score-low)" : "var(--text-muted)",
                      }}>
                        {item.priceDirection === "down" && <TrendingDown size={13} />}
                        {item.priceDirection === "up" && <TrendingUp size={13} />}
                        {item.priceChange}
                      </div>
                      {item.note && (
                        <span style={{ fontSize: 11, color: "var(--text-muted)", fontStyle: "italic" }}>
                          — {item.note}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                    <button onClick={() => toggleAlert(item.id)} title={item.priceAlert ? "Disable alert" : "Enable alert"} style={{
                      width: 36, height: 36, borderRadius: "var(--radius-xs)",
                      background: item.priceAlert ? "var(--accent-light)" : "var(--bg-input)",
                      border: `1px solid ${item.priceAlert ? "var(--accent-border)" : "var(--border-medium)"}`,
                      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {item.priceAlert ? <Bell size={15} color="var(--accent-primary)" /> : <BellOff size={15} color="var(--text-muted)" />}
                    </button>
                    <Link href={`/product/${item.id}`} style={{
                      width: 36, height: 36, borderRadius: "var(--radius-xs)",
                      background: "var(--bg-input)", border: "1px solid var(--border-medium)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <ExternalLink size={15} color="var(--text-muted)" />
                    </Link>
                    <button onClick={() => removeItem(item.id)} style={{
                      width: 36, height: 36, borderRadius: "var(--radius-xs)",
                      background: "var(--bg-input)", border: "1px solid var(--border-medium)",
                      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Trash2 size={15} color="var(--text-muted)" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {items.length === 0 && (
            <div style={{
              background: "var(--bg-surface)", border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-lg)", padding: "80px 40px",
              textAlign: "center", marginTop: 20,
            }}>
              <Heart size={48} color="var(--border-strong)" strokeWidth={1} />
              <h3 style={{ fontSize: 18, fontWeight: 500, marginTop: 16, marginBottom: 8 }}>Your wishlist is empty</h3>
              <p style={{ fontSize: 14, color: "var(--text-muted)", maxWidth: 380, margin: "0 auto 24px" }}>
                Browse products and tap the heart icon to save items here for later comparison and price tracking.
              </p>
              <Link href="/" className="btn-primary" style={{ textDecoration: "none" }}>
                Browse Products <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
