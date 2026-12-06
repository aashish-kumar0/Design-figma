"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Star, Heart, Check, X, Crown, Plus, Trash2, ExternalLink,
  ChevronDown, ArrowRight, Shield, Zap, Leaf, Award, TrendingDown
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════════
   COMPARISON DATA
   ═══════════════════════════════════════════════════════════════════════════════ */

const COMPARE_PRODUCTS = [
  {
    id: "quaker-oats", name: "Premium Whole Grain Oats", brand: "QUAKER",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300&h=300&fit=crop",
    score: 8.9, bestLabel: "Best Overall", bestColor: "var(--score-high)",
    price: { amazon: 175, flipkart: 189, bigbasket: 182 },
    rating: 4.6, reviews: "23.4K",
    nutrition: { protein: "13.5g", carbs: "58g", sugar: "0.8g", fiber: "11g", calories: 367, sodium: "3mg" },
    ingredients: { total: 1, harmful: 0, safe: 1, safetyScore: 99 },
    badges: ["High Protein", "Low Sugar", "FSSAI Certified"],
    pros: ["Highest protein content", "Lowest sugar in segment", "Best price"],
    cons: ["Plain taste", "Limited availability on Blinkit"],
  },
  {
    id: "saffola-oats", name: "Organic Rolled Oats", brand: "SAFFOLA",
    image: "https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=300&h=300&fit=crop",
    score: 7.2, bestLabel: null, bestColor: null,
    price: { amazon: 189, flipkart: 199, bigbasket: 195 },
    rating: 4.3, reviews: "12.8K",
    nutrition: { protein: "10.5g", carbs: "62g", sugar: "2.1g", fiber: "8g", calories: 389, sodium: "5mg" },
    ingredients: { total: 3, harmful: 0, safe: 3, safetyScore: 92 },
    badges: ["Vegan", "High Fiber", "Organic"],
    pros: ["Organic certification", "Good fiber", "Widely available"],
    cons: ["Higher sugar than Quaker", "Higher price per serving"],
  },
  {
    id: "bagrys-oats", name: "White Oats 1kg", brand: "BAGRY'S",
    image: "https://images.unsplash.com/photo-1504308805006-0f7a5f1f0f71?w=300&h=300&fit=crop",
    score: 6.5, bestLabel: "Budget Pick", bestColor: "var(--score-mid)",
    price: { amazon: 165, flipkart: 175, bigbasket: null },
    rating: 3.9, reviews: "5.4K",
    nutrition: { protein: "9.2g", carbs: "65g", sugar: "3.4g", fiber: "7g", calories: 402, sodium: "8mg" },
    ingredients: { total: 2, harmful: 0, safe: 2, safetyScore: 88 },
    badges: ["Budget Pick", "Whole Grain"],
    pros: ["Cheapest option", "Good availability on Amazon"],
    cons: ["Highest sugar", "Lower protein", "Fewer reviews"],
  },
];

const COMPARISON_ROWS = [
  { label: "AI Health Score", key: "score", type: "score" },
  { label: "Best Price", key: "bestPrice", type: "price" },
  { label: "Rating", key: "rating", type: "rating" },
  { label: "Protein (per 100g)", key: "protein", type: "nutrition" },
  { label: "Sugar (per 100g)", key: "sugar", type: "nutrition_low" },
  { label: "Fiber (per 100g)", key: "fiber", type: "nutrition" },
  { label: "Calories (per 100g)", key: "calories", type: "nutrition_low" },
  { label: "Sodium (per 100g)", key: "sodium", type: "nutrition_low" },
  { label: "Ingredient Safety", key: "safety", type: "safety" },
  { label: "Harmful Ingredients", key: "harmful", type: "harmful" },
];

function getScoreColor(s) { if (s >= 8) return "var(--score-high)"; if (s >= 6) return "var(--score-mid)"; return "var(--score-low)"; }
function getCellValue(product, row) {
  switch (row.key) {
    case "score": return product.score;
    case "bestPrice": return Math.min(...Object.values(product.price).filter(Boolean));
    case "rating": return product.rating;
    case "protein": return product.nutrition.protein;
    case "sugar": return product.nutrition.sugar;
    case "fiber": return product.nutrition.fiber;
    case "calories": return product.nutrition.calories;
    case "sodium": return product.nutrition.sodium;
    case "safety": return product.ingredients.safetyScore;
    case "harmful": return product.ingredients.harmful;
    default: return "-";
  }
}

function isBest(products, row, product) {
  const vals = products.map(p => {
    const v = getCellValue(p, row);
    return typeof v === "string" ? parseFloat(v) : v;
  });
  const pv = typeof getCellValue(product, row) === "string" ? parseFloat(getCellValue(product, row)) : getCellValue(product, row);
  if (row.type === "nutrition_low" || row.type === "harmful") return pv === Math.min(...vals);
  if (row.type === "price") return pv === Math.min(...vals);
  return pv === Math.max(...vals);
}

/* ═══════════════════════════════════════════════════════════════════════════════
   COMPARE PAGE
   ═══════════════════════════════════════════════════════════════════════════════ */

export default function ComparePage() {
  const products = COMPARE_PRODUCTS;
  const colWidth = `${100 / (products.length + 1)}%`;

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
              <Link href="/search" style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "none" }}>Search</Link>
              <span style={{ color: "var(--text-muted)", fontSize: 11 }}>›</span>
              <span style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>Compare</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-body)", fontSize: 26, fontWeight: 600, letterSpacing: "-0.015em", marginBottom: 6 }}>
              Side-by-Side Comparison
            </h1>
            <p style={{ fontSize: 14, color: "var(--text-muted)", margin: 0 }}>
              Comparing {products.length} products in <strong>Oats & Breakfast Cereals</strong>
            </p>
          </div>
        </div>

        <div className="section" style={{ paddingTop: 32, paddingBottom: 80 }}>
          {/* AI Pick Banner */}
          <div style={{
            background: "linear-gradient(135deg, var(--accent-lighter), #E8F5E0)",
            border: "1.5px solid var(--accent-border)",
            borderRadius: "var(--radius-lg)", padding: "20px 24px",
            marginBottom: 28, display: "flex", alignItems: "center", gap: 16,
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: "50%", background: "var(--accent-primary)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <Crown size={22} color="white" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: "var(--accent-dark)", marginBottom: 3 }}>
                CartIQ AI Pick: Quaker Premium Whole Grain Oats
              </div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7 }}>
                Best overall score of 8.9/10 — highest protein (13.5g), lowest sugar (0.8g), and cheapest at ₹175 on Amazon.
                Based on your health goal (weight loss), this offers the best protein-to-calorie ratio in the segment.
              </div>
            </div>
            <Link href="/product/quaker-oats" className="btn-primary" style={{ flexShrink: 0, textDecoration: "none", padding: "10px 22px", fontSize: 13 }}>
              View Product <ArrowRight size={14} />
            </Link>
          </div>

          {/* Product header cards */}
          <div style={{
            display: "grid", gridTemplateColumns: `180px repeat(${products.length}, 1fr)`,
            gap: 2, marginBottom: 2,
          }}>
            <div />
            {products.map(p => (
              <div key={p.id} style={{
                background: "var(--bg-surface)", borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
                border: p.bestLabel ? `2px solid ${p.bestColor}` : "1px solid var(--border-default)",
                borderBottom: "none",
                padding: "24px 18px", textAlign: "center", position: "relative",
              }}>
                {p.bestLabel && (
                  <div style={{
                    position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                    background: p.bestColor, color: "white",
                    borderRadius: "var(--radius-pill)", padding: "3px 14px",
                    fontSize: 10, fontWeight: 700, fontFamily: "var(--font-ui)",
                    textTransform: "uppercase", letterSpacing: "0.06em", whiteSpace: "nowrap",
                  }}>{p.bestLabel}</div>
                )}
                <div style={{
                  width: 80, height: 80, margin: "0 auto 12px",
                  background: "var(--bg-muted)", borderRadius: "var(--radius-sm)",
                  display: "flex", alignItems: "center", justifyContent: "center", padding: 10,
                }}>
                  <img src={p.image} alt={p.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                </div>
                <div style={{ fontSize: 10, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{p.brand}</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)", marginTop: 3, minHeight: 40 }}>{p.name}</div>
                <div style={{ display: "flex", justifyContent: "center", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
                  {p.badges.slice(0, 2).map(b => (
                    <span key={b} style={{ fontSize: 9, padding: "2px 8px", borderRadius: "var(--radius-pill)", background: "var(--accent-light)", color: "var(--accent-primary)", fontFamily: "var(--font-ui)", fontWeight: 600 }}>{b}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Comparison table */}
          <div style={{
            background: "var(--bg-surface)", border: "1px solid var(--border-default)",
            borderRadius: "0 0 var(--radius-lg) var(--radius-lg)", overflow: "hidden",
          }}>
            {COMPARISON_ROWS.map((row, ri) => (
              <div key={row.key} style={{
                display: "grid", gridTemplateColumns: `180px repeat(${products.length}, 1fr)`,
                borderBottom: ri < COMPARISON_ROWS.length - 1 ? "1px solid var(--border-subtle)" : "none",
              }}>
                <div style={{
                  padding: "14px 18px", fontSize: 13, fontWeight: 500,
                  color: "var(--text-body)", background: ri % 2 === 0 ? "var(--bg-input)" : "transparent",
                  display: "flex", alignItems: "center",
                }}>
                  {row.label}
                </div>
                {products.map(p => {
                  const val = getCellValue(p, row);
                  const best = isBest(products, row, p);
                  return (
                    <div key={p.id} style={{
                      padding: "14px 18px", textAlign: "center",
                      background: best ? "var(--accent-lighter)" : (ri % 2 === 0 ? "var(--bg-input)" : "transparent"),
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
                      borderLeft: "1px solid var(--border-subtle)",
                    }}>
                      {row.type === "score" && (
                        <span style={{
                          fontSize: 18, fontWeight: 700, fontFamily: "var(--font-ui)",
                          color: getScoreColor(val),
                        }}>{val}<span style={{ fontSize: 12, fontWeight: 400, color: "var(--text-muted)" }}>/10</span></span>
                      )}
                      {row.type === "price" && (
                        <span style={{ fontSize: 16, fontWeight: 600, fontFamily: "var(--font-ui)", color: best ? "var(--score-high)" : "var(--text-primary)" }}>
                          ₹{val}
                          {best && <TrendingDown size={13} style={{ marginLeft: 4, verticalAlign: "text-bottom" }} />}
                        </span>
                      )}
                      {row.type === "rating" && (
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <Star size={14} fill="#DAA520" stroke="#DAA520" strokeWidth={1} />
                          <span style={{ fontSize: 14, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-primary)" }}>{val}</span>
                          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>({p.reviews})</span>
                        </div>
                      )}
                      {(row.type === "nutrition" || row.type === "nutrition_low") && (
                        <span style={{
                          fontSize: 14, fontWeight: best ? 600 : 400,
                          fontFamily: "var(--font-ui)",
                          color: best ? "var(--score-high)" : "var(--text-body)",
                        }}>
                          {val}
                          {best && <Check size={13} style={{ marginLeft: 3, verticalAlign: "text-bottom" }} color="var(--score-high)" />}
                        </span>
                      )}
                      {row.type === "safety" && (
                        <span style={{
                          fontSize: 14, fontWeight: 600, fontFamily: "var(--font-ui)",
                          color: val >= 95 ? "var(--score-high)" : val >= 85 ? "var(--score-mid)" : "var(--score-low)",
                        }}>{val}/100</span>
                      )}
                      {row.type === "harmful" && (
                        <span style={{
                          fontSize: 14, fontWeight: 600, fontFamily: "var(--font-ui)",
                          color: val === 0 ? "var(--score-high)" : "var(--score-low)",
                        }}>
                          {val === 0 ? "None ✓" : val}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Pros & Cons */}
          <div style={{
            display: "grid", gridTemplateColumns: `repeat(${products.length}, 1fr)`,
            gap: 16, marginTop: 28,
          }}>
            {products.map(p => (
              <div key={p.id} style={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)", padding: "22px 20px",
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}>
                  <Award size={14} color="var(--accent-primary)" /> {p.brand} — Pros & Cons
                </div>
                <div style={{ marginBottom: 14 }}>
                  {p.pros.map(pro => (
                    <div key={pro} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "var(--text-body)", marginBottom: 6 }}>
                      <Check size={14} color="var(--score-high)" strokeWidth={2.5} style={{ marginTop: 2, flexShrink: 0 }} />
                      <span>{pro}</span>
                    </div>
                  ))}
                </div>
                <div>
                  {p.cons.map(con => (
                    <div key={con} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "var(--text-body)", marginBottom: 6 }}>
                      <X size={14} color="var(--score-low)" strokeWidth={2.5} style={{ marginTop: 2, flexShrink: 0 }} />
                      <span>{con}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Platform pricing */}
          <div style={{
            background: "var(--bg-surface)", border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-lg)", padding: 24, marginTop: 28,
          }}>
            <h3 style={{ fontSize: 17, fontWeight: 500, marginBottom: 18 }}>Platform Pricing Breakdown</h3>
            <div style={{
              display: "grid", gridTemplateColumns: `180px repeat(${products.length}, 1fr)`,
            }}>
              <div style={{ padding: "10px 0", fontWeight: 600, fontSize: 12, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Platform</div>
              {products.map(p => (
                <div key={p.id} style={{ padding: "10px 0", textAlign: "center", fontWeight: 600, fontSize: 12, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{p.brand}</div>
              ))}
              {["amazon", "flipkart", "bigbasket"].map(platform => (
                <div key={platform} style={{
                  display: "contents",
                }}>
                  <div style={{ padding: "12px 0", fontSize: 14, color: "var(--text-body)", borderTop: "1px solid var(--border-subtle)", textTransform: "capitalize" }}>{platform}</div>
                  {products.map(p => {
                    const price = p.price[platform];
                    const lowestForProduct = Math.min(...Object.values(p.price).filter(Boolean));
                    return (
                      <div key={p.id} style={{ padding: "12px 0", textAlign: "center", borderTop: "1px solid var(--border-subtle)", borderLeft: "1px solid var(--border-subtle)" }}>
                        {price ? (
                          <span style={{
                            fontSize: 14, fontFamily: "var(--font-ui)",
                            fontWeight: price === lowestForProduct ? 600 : 400,
                            color: price === lowestForProduct ? "var(--score-high)" : "var(--text-body)",
                            display: "inline-flex", alignItems: "center", gap: 4,
                          }}>
                            ₹{price}
                            {price === lowestForProduct && (
                              <span style={{ fontSize: 9, background: "var(--accent-light)", color: "var(--accent-primary)", padding: "1px 6px", borderRadius: "var(--radius-pill)", fontWeight: 700 }}>LOWEST</span>
                            )}
                          </span>
                        ) : (
                          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>N/A</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
