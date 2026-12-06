"use client";
import { useState, useEffect, useRef } from "react";
import { use } from "react";
import Link from "next/link";
import {
  ChevronRight, ChevronDown, ChevronUp, Heart, Bell, Star,
  Check, User, Sparkles, ExternalLink, Shield, AlertTriangle,
  Leaf, TrendingDown, ShoppingBag, Award, ArrowLeft
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Area, AreaChart
} from "recharts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ═══════════════════════════════════════════════════════════════════════════════
   MOCK DATA
   ═══════════════════════════════════════════════════════════════════════════════ */

const PRODUCT_DATA = {
  "saffola-oats": {
    id: "saffola-oats",
    name: "Organic Rolled Oats",
    brand: "SAFFOLA",
    category: "food",
    image: "https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=600&h=600&fit=crop&auto=format",
    score: 7.2,
    description: "Heart-healthy breakfast option made from 100% whole grain rolled oats. Rich in dietary fiber and beta-glucan, clinically shown to help reduce cholesterol when consumed as part of a balanced diet.",
    rating: 4.3,
    reviews: "12,847",
    badges: ["Vegan", "High Fiber", "FSSAI Certified", "Whole Grain"],
    platforms: [
      { name: "Amazon", price: 189, url: "#", inStock: true },
      { name: "Flipkart", price: 199, url: "#", inStock: true },
      { name: "BigBasket", price: 195, url: "#", inStock: true },
      { name: "Blinkit", price: 209, url: "#", inStock: false },
    ],
    nutrition: {
      "Calories": { value: "68 kcal", pct: 3 },
      "Protein": { value: "2.6g", pct: 5 },
      "Carbohydrates": { value: "11.5g", pct: 4 },
      "Sugar": { value: "0.2g", pct: 0.5 },
      "Fiber": { value: "1.8g", pct: 7 },
      "Fat": { value: "1.4g", pct: 2 },
      "Sodium": { value: "2mg", pct: 0.1 },
    },
    ingredients: [
      { name: "Rolled Oats (100%)", status: "safe", fn: "Whole Grain Base", detail: "Unprocessed whole grain, high in beta-glucan fiber" },
      { name: "Oat Bran", status: "safe", fn: "Dietary Fiber", detail: "Soluble fiber that helps lower cholesterol" },
      { name: "Salt", status: "caution", fn: "Flavor Enhancer", detail: "Minimal amount — 2mg sodium per serving" },
    ],
    priceHistory: [
      { month: "Jan", amazon: 215, flipkart: 225 },
      { month: "Feb", amazon: 210, flipkart: 220 },
      { month: "Mar", amazon: 199, flipkart: 215 },
      { month: "Apr", amazon: 195, flipkart: 205 },
      { month: "May", amazon: 189, flipkart: 199 },
      { month: "Jun", amazon: 189, flipkart: 199 },
    ],
    alternatives: [
      {
        id: "quaker-oats", name: "Premium Whole Grain Oats", brand: "QUAKER",
        image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=200&h=200&fit=crop&auto=format",
        score: 8.9, price: 175, protein: "6g", sugar: "0g", verdict: "Best overall",
      },
      {
        id: "bagrrys-oats", name: "White Oats Premium", brand: "BAGRRY'S",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop&auto=format",
        score: 8.2, price: 165, protein: "4g", sugar: "0.5g", verdict: "Best value",
      },
      {
        id: "true-elements", name: "Steel Cut Oats", brand: "TRUE ELEMENTS",
        image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=200&h=200&fit=crop&auto=format",
        score: 8.5, price: 199, protein: "5.2g", sugar: "0g", verdict: "Most natural",
      },
    ],
  },
};

// Default fallback for any slug
const DEFAULT_PRODUCT = PRODUCT_DATA["saffola-oats"];

const AI_VERDICT = "Based on your weight management goals, Quaker Oats is the clear winner here. With 6g of protein per serving — more than double Saffola's 2.6g — and absolutely zero added sugar, it outperforms on every nutritional metric that matters for your profile. The ₹14 price advantage (₹175 vs ₹189) makes it both the healthiest and most economical choice. The higher fiber content also means better satiety, helping you stay full longer between meals.";

/* ═══════════════════════════════════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════════════════════════════════ */

function formatPrice(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function getScoreColor(score) {
  if (score >= 8) return "var(--score-high)";
  if (score >= 6) return "var(--score-mid)";
  return "var(--score-low)";
}

/* ═══════════════════════════════════════════════════════════════════════════════
   SCORE RING
   ═══════════════════════════════════════════════════════════════════════════════ */

function ScoreRing({ score, size = 72, strokeWidth = 5 }) {
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 10) * circumference;

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} className="score-ring-bg" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          className="score-ring-fill"
          stroke={getScoreColor(score)}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
      }}>
        <span style={{
          fontFamily: "var(--font-ui)",
          fontSize: size * 0.3,
          fontWeight: 700,
          color: getScoreColor(score),
          lineHeight: 1,
        }}>{score}</span>
        <span style={{
          fontSize: size * 0.12,
          color: "var(--text-muted)",
          marginTop: 1,
        }}>/10</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   AI VERDICT STREAMING
   ═══════════════════════════════════════════════════════════════════════════════ */

function AIVerdictBox() {
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    idx.current = 0;
    setText("");
    setDone(false);
    const iv = setInterval(() => {
      if (idx.current < AI_VERDICT.length) {
        idx.current += 1;
        setText(AI_VERDICT.slice(0, idx.current));
      } else {
        setDone(true);
        clearInterval(iv);
      }
    }, 16);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "1px solid var(--accent-border)",
      borderRadius: "var(--radius-lg)",
      padding: 28,
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        paddingBottom: 16, marginBottom: 20,
        borderBottom: "1px solid var(--border-subtle)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="pulse-dot" style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "var(--accent-primary)",
          }} />
          <Sparkles size={16} color="var(--accent-primary)" />
          <span style={{
            fontSize: 12, fontWeight: 600,
            fontFamily: "var(--font-ui)",
            color: "var(--accent-primary)",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}>
            CartIQ AI Verdict
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <User size={13} color="var(--text-muted)" />
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
            Personalized to your profile
          </span>
        </div>
      </div>

      <p style={{
        fontSize: 15, color: "var(--text-body)", lineHeight: 1.8, margin: 0,
      }}>
        {text}
        {!done && (
          <span className="shimmer-cursor" style={{
            display: "inline-block", width: 2, height: 17,
            background: "var(--accent-primary)",
            marginLeft: 3, verticalAlign: "text-bottom",
          }} />
        )}
      </p>

      {done && (
        <div style={{
          borderTop: "1px solid var(--border-subtle)",
          marginTop: 20, paddingTop: 16,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <span style={{
            background: "var(--status-safe-bg)",
            color: "var(--status-safe-text)",
            borderRadius: "var(--radius-pill)",
            padding: "6px 16px",
            fontSize: 12, fontWeight: 600,
            fontFamily: "var(--font-ui)",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
          }}>
            BUY ALTERNATIVE
          </span>
          <span style={{ fontSize: 15, fontWeight: 500, color: "var(--text-primary)" }}>
            Quaker Premium Whole Grain Oats
          </span>
          <span style={{ fontSize: 13, color: "var(--score-high)", fontWeight: 600, fontFamily: "var(--font-ui)" }}>
            Save ₹14
          </span>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   PRICE HISTORY CHART
   ═══════════════════════════════════════════════════════════════════════════════ */

function PriceHistoryChart({ data }) {
  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)",
      padding: 24,
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 20,
      }}>
        <h3 style={{ fontSize: 16, fontWeight: 500 }}>Price History (6 Months)</h3>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 12, height: 3, borderRadius: 2, background: "var(--accent-primary)" }} />
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Amazon</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 12, height: 3, borderRadius: 2, background: "var(--score-mid)" }} />
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Flipkart</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="amazonGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.15} />
              <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "var(--text-muted)" }}
            axisLine={{ stroke: "var(--border-default)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "var(--text-muted)" }}
            axisLine={false}
            tickLine={false}
            domain={[150, 240]}
            tickFormatter={(v) => `₹${v}`}
          />
          <Tooltip
            contentStyle={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-sm)",
              fontSize: 13,
              boxShadow: "var(--shadow-md)",
            }}
            formatter={(value) => [`₹${value}`, ""]}
          />
          <Area
            type="monotone"
            dataKey="amazon"
            stroke="var(--accent-primary)"
            strokeWidth={2}
            fill="url(#amazonGrad)"
            dot={{ r: 3, fill: "var(--accent-primary)" }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="flipkart"
            stroke="var(--score-mid)"
            strokeWidth={2}
            strokeDasharray="4 4"
            dot={{ r: 3, fill: "var(--score-mid)" }}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div style={{
        marginTop: 14,
        padding: "10px 14px",
        background: "var(--accent-lighter)",
        borderRadius: "var(--radius-sm)",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <TrendingDown size={14} color="var(--accent-primary)" />
        <span style={{ fontSize: 12, color: "var(--accent-primary)", fontWeight: 500 }}>
          Price dropped ₹26 on Amazon in the last 6 months — currently at its lowest
        </span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   COMPARISON TABLE
   ═══════════════════════════════════════════════════════════════════════════════ */

function ComparisonTable({ original, alternatives }) {
  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
    }}>
      <div style={{
        padding: "18px 24px",
        borderBottom: "1px solid var(--border-subtle)",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <Award size={16} color="var(--accent-primary)" />
        <h3 style={{ fontSize: 16, fontWeight: 500, margin: 0 }}>Side-by-Side Comparison</h3>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          fontFamily: "var(--font-ui)",
          fontSize: 13,
        }}>
          <thead>
            <tr style={{ background: "var(--bg-input)" }}>
              <th style={{ padding: "12px 20px", textAlign: "left", fontWeight: 500, color: "var(--text-muted)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Metric
              </th>
              <th style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: "var(--text-body)" }}>
                {original.brand}
                <div style={{ fontSize: 10, fontWeight: 400, color: "var(--text-muted)", marginTop: 2 }}>Original</div>
              </th>
              {alternatives.map((alt) => (
                <th key={alt.id} style={{ padding: "12px 16px", textAlign: "center", fontWeight: 600, color: alt.verdict === "Best overall" ? "var(--accent-primary)" : "var(--text-body)" }}>
                  {alt.brand}
                  <div style={{ fontSize: 10, fontWeight: 400, color: alt.verdict === "Best overall" ? "var(--accent-primary)" : "var(--text-muted)", marginTop: 2 }}>{alt.verdict}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { label: "Price", orig: "₹189", values: alternatives.map(a => formatPrice(a.price)) },
              { label: "Score", orig: "7.2 / 10", values: alternatives.map(a => `${a.score} / 10`) },
              { label: "Protein", orig: "2.6g", values: alternatives.map(a => a.protein) },
              { label: "Sugar", orig: "0.2g", values: alternatives.map(a => a.sugar) },
            ].map((row, i) => (
              <tr key={row.label} style={{ borderTop: "1px solid var(--border-subtle)" }}>
                <td style={{ padding: "14px 20px", fontWeight: 500, color: "var(--text-secondary)" }}>{row.label}</td>
                <td style={{ padding: "14px 16px", textAlign: "center", color: "var(--text-body)" }}>{row.orig}</td>
                {row.values.map((v, j) => {
                  const isBest = row.label === "Price"
                    ? parseFloat(v.replace(/[₹,]/g, "")) <= parseFloat(row.orig.replace(/[₹,]/g, ""))
                    : row.label === "Sugar"
                      ? parseFloat(v) <= parseFloat(row.orig)
                      : parseFloat(v) >= parseFloat(row.orig);
                  return (
                    <td key={j} style={{
                      padding: "14px 16px", textAlign: "center",
                      color: isBest ? "var(--score-high)" : "var(--text-body)",
                      fontWeight: isBest ? 600 : 400,
                    }}>
                      {v}
                      {isBest && row.label !== "Price" && (
                        <span style={{ marginLeft: 4 }}>↑</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   COLLAPSIBLE SECTION
   ═══════════════════════════════════════════════════════════════════════════════ */

function CollapsibleSection({ title, icon: Icon, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      transition: "var(--ease-default)",
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%",
        padding: "20px 24px",
        background: "transparent",
        border: "none",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        cursor: "pointer",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {Icon && <Icon size={18} color="var(--accent-primary)" strokeWidth={1.8} />}
          <span style={{ fontSize: 15, fontWeight: 500, color: "var(--text-primary)" }}>{title}</span>
        </div>
        {open ? <ChevronUp size={18} color="var(--text-muted)" /> : <ChevronDown size={18} color="var(--text-muted)" />}
      </button>
      {open && (
        <div style={{
          padding: "0 24px 24px",
          animation: "fadeIn 0.3s ease",
        }}>
          {children}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   PRODUCT DETAIL PAGE
   ═══════════════════════════════════════════════════════════════════════════════ */

export default function ProductDetailPage({ params }) {
  const resolvedParams = use(params);
  const product = PRODUCT_DATA[resolvedParams.slug] || DEFAULT_PRODUCT;

  const statusColors = {
    safe: { bg: "var(--status-safe-bg)", text: "var(--status-safe-text)", icon: Check },
    caution: { bg: "var(--status-caution-bg)", text: "var(--status-caution-text)", icon: AlertTriangle },
    avoid: { bg: "var(--status-avoid-bg)", text: "var(--status-avoid-text)", icon: Shield },
  };

  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg-page)", minHeight: "100vh", paddingBottom: 80 }}>
        {/* Breadcrumb */}
        <div style={{
          background: "var(--bg-surface)",
          borderBottom: "1px solid var(--border-subtle)",
          padding: "14px 0",
        }}>
          <div className="section" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Link href="/" style={{
              color: "var(--accent-primary)", fontSize: 13, fontWeight: 500,
              textDecoration: "none", display: "flex", alignItems: "center", gap: 4,
            }}>
              <ArrowLeft size={14} /> Home
            </Link>
            <ChevronRight size={12} color="var(--text-muted)" />
            <span style={{ fontSize: 13, color: "var(--text-muted)", textTransform: "capitalize" }}>
              {product.category}
            </span>
            <ChevronRight size={12} color="var(--text-muted)" />
            <span style={{ fontSize: 13, color: "var(--text-body)" }}>
              {product.name}
            </span>
          </div>
        </div>

        <div className="section" style={{ paddingTop: 40 }}>
          <div className="grid-detail" style={{
            display: "grid",
            gridTemplateColumns: "58% 42%",
            gap: 28,
          }}>
            {/* ── LEFT COLUMN ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Product hero card */}
              <div style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)",
                padding: 28,
              }}>
                <div style={{
                  fontSize: 11, fontFamily: "var(--font-ui)", fontWeight: 600,
                  color: "var(--text-muted)", textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}>
                  {product.brand}
                </div>
                <h1 style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 28, fontWeight: 500,
                  color: "var(--text-primary)",
                  margin: "8px 0 16px",
                  letterSpacing: "-0.01em",
                }}>
                  {product.name}
                </h1>

                {/* Rating + reviews */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <div style={{ display: "flex", gap: 2 }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={14}
                        fill={s <= Math.round(product.rating) ? "#DAA520" : "none"}
                        stroke={s <= Math.round(product.rating) ? "#DAA520" : "var(--border-strong)"}
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: 13, color: "var(--text-secondary)", fontFamily: "var(--font-ui)" }}>
                    {product.rating} · {product.reviews} reviews
                  </span>
                </div>

                {/* Badges */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                  {product.badges.map((badge) => (
                    <span key={badge} className="pill" style={{
                      background: "var(--accent-light)",
                      color: "var(--accent-primary)",
                    }}>
                      <Leaf size={12} /> {badge}
                    </span>
                  ))}
                </div>

                {/* Image */}
                <div style={{
                  background: "var(--bg-muted)",
                  borderRadius: "var(--radius-md)",
                  height: 320,
                  padding: 40,
                  marginBottom: 24,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                  />
                </div>

                {/* Description */}
                <div style={{
                  borderTop: "1px solid var(--border-subtle)",
                  paddingTop: 20,
                }}>
                  <p style={{ fontSize: 15, color: "var(--text-body)", lineHeight: 1.75 }}>
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Nutrition */}
              <CollapsibleSection title="Nutrition per serving (40g)" icon={Leaf} defaultOpen={true}>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 10,
                }}>
                  {Object.entries(product.nutrition).map(([key, data]) => (
                    <div key={key} style={{
                      background: "var(--bg-input)",
                      borderRadius: "var(--radius-sm)",
                      padding: 14,
                      textAlign: "center",
                    }}>
                      <div style={{
                        fontSize: 18, fontWeight: 600,
                        fontFamily: "var(--font-ui)",
                        color: "var(--text-primary)",
                      }}>{data.value}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{key}</div>
                      <div style={{
                        marginTop: 6, height: 3,
                        background: "var(--border-subtle)",
                        borderRadius: 2,
                        overflow: "hidden",
                      }}>
                        <div style={{
                          height: "100%",
                          width: `${Math.min(data.pct * 10, 100)}%`,
                          background: data.pct > 5 ? "var(--score-high)" : "var(--border-medium)",
                          borderRadius: 2,
                          transition: "width 1s ease",
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CollapsibleSection>

              {/* Ingredients */}
              <CollapsibleSection title="Ingredient Quality Analysis" icon={Shield} defaultOpen={true}>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {product.ingredients.map((ing) => {
                    const c = statusColors[ing.status];
                    const StatusIcon = c.icon;
                    return (
                      <div key={ing.name} style={{
                        display: "flex", alignItems: "center", gap: 14,
                        padding: "14px 16px",
                        background: c.bg,
                        borderRadius: "var(--radius-sm)",
                      }}>
                        <StatusIcon size={16} color={c.text} strokeWidth={2} />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ fontSize: 14, fontWeight: 500, color: c.text }}>{ing.name}</span>
                            <span style={{
                              fontSize: 10, fontWeight: 600,
                              fontFamily: "var(--font-ui)",
                              color: c.text,
                              textTransform: "uppercase",
                              letterSpacing: "0.06em",
                              opacity: 0.8,
                            }}>
                              {ing.status}
                            </span>
                          </div>
                          <div style={{ fontSize: 12, color: c.text, opacity: 0.8, marginTop: 2 }}>
                            {ing.fn} — {ing.detail}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CollapsibleSection>

              {/* Price History Chart */}
              <PriceHistoryChart data={product.priceHistory} />

              {/* Comparison Table */}
              <ComparisonTable original={product} alternatives={product.alternatives} />

              {/* AI Verdict */}
              <AIVerdictBox />
            </div>

            {/* ── RIGHT COLUMN (Sticky) ── */}
            <div>
              <div style={{ position: "sticky", top: 84, display: "flex", flexDirection: "column", gap: 20 }}>
                {/* Price panel */}
                <div style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-default)",
                  borderRadius: "var(--radius-lg)",
                  padding: 24,
                  boxShadow: "var(--shadow-sm)",
                }}>
                  {/* Score */}
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    marginBottom: 24, paddingBottom: 20,
                    borderBottom: "1px solid var(--border-subtle)",
                  }}>
                    <ScoreRing score={product.score} size={72} strokeWidth={5} />
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-ui)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        Health Score
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)", marginTop: 4 }}>
                        {product.score >= 8 ? "Excellent" : product.score >= 6 ? "Good" : "Fair"}
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>
                        Based on nutrition & ingredients
                      </div>
                    </div>
                  </div>

                  {/* Live prices */}
                  <div style={{
                    fontSize: 11, fontWeight: 600,
                    fontFamily: "var(--font-ui)",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: 14,
                  }}>
                    Live Prices
                  </div>

                  {product.platforms.map((p, i) => (
                    <div key={p.name} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "14px 16px",
                      background: i === 0 ? "var(--accent-lighter)" : "transparent",
                      borderRadius: "var(--radius-sm)",
                      marginBottom: 6,
                      opacity: p.inStock ? 1 : 0.5,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>
                          {p.name}
                        </span>
                        {i === 0 && (
                          <span style={{
                            background: "var(--accent-primary)", color: "white",
                            fontSize: 10, fontWeight: 600,
                            fontFamily: "var(--font-ui)",
                            padding: "3px 8px",
                            borderRadius: "var(--radius-xs)",
                            display: "flex", alignItems: "center", gap: 3,
                          }}>
                            <Check size={10} strokeWidth={3} /> Lowest
                          </span>
                        )}
                        {!p.inStock && (
                          <span style={{ fontSize: 11, color: "var(--score-low)", fontWeight: 500 }}>
                            Out of stock
                          </span>
                        )}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{
                          fontSize: 18, fontWeight: 600,
                          fontFamily: "var(--font-ui)",
                          color: "var(--text-primary)",
                        }}>
                          {formatPrice(p.price)}
                        </span>
                        {p.inStock && (
                          <button className="btn-primary" style={{
                            padding: "8px 18px", fontSize: 12,
                            boxShadow: "none", borderRadius: "var(--radius-pill)",
                          }}>
                            View <ExternalLink size={11} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Price alert */}
                  <button style={{
                    width: "100%",
                    marginTop: 16,
                    padding: "14px",
                    background: "transparent",
                    border: "1px dashed var(--border-medium)",
                    borderRadius: "var(--radius-sm)",
                    cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    fontSize: 13, color: "var(--text-secondary)",
                    fontFamily: "var(--font-body)",
                    transition: "var(--ease-default)",
                  }}>
                    <Bell size={16} />
                    Set price drop alert
                  </button>
                </div>

                {/* Alternatives panel */}
                <div style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-default)",
                  borderRadius: "var(--radius-lg)",
                  padding: 24,
                }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 8,
                    marginBottom: 18,
                  }}>
                    <Sparkles size={16} color="var(--accent-primary)" />
                    <span style={{ fontSize: 15, fontWeight: 500, color: "var(--text-primary)" }}>
                      Better alternatives for you
                    </span>
                  </div>

                  {product.alternatives.map((alt, i) => (
                    <div key={alt.id} style={{
                      display: "flex", alignItems: "center", gap: 14,
                      padding: 14,
                      border: i === 0 ? "1.5px solid var(--accent-border)" : "1px solid var(--border-default)",
                      background: i === 0 ? "var(--accent-lighter)" : "var(--bg-surface)",
                      borderRadius: "var(--radius-md)",
                      marginBottom: 10,
                      cursor: "pointer",
                      transition: "var(--ease-default)",
                    }}>
                      <div style={{
                        width: 52, height: 52,
                        background: "var(--bg-muted)",
                        borderRadius: "var(--radius-xs)",
                        padding: 6, flexShrink: 0,
                        overflow: "hidden",
                      }}>
                        <img src={alt.image} alt={alt.name}
                          style={{ width: "100%", height: "100%", objectFit: "contain" }}
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 10, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                          {alt.brand}
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)", marginBottom: 2 }}>
                          {alt.name}
                        </div>
                        <div style={{ display: "flex", gap: 8, fontSize: 12 }}>
                          <span style={{ color: "var(--text-body)", fontFamily: "var(--font-ui)", fontWeight: 600 }}>
                            {formatPrice(alt.price)}
                          </span>
                          {i === 0 && (
                            <span style={{ color: "var(--accent-primary)", fontWeight: 500, fontSize: 11 }}>
                              {alt.verdict}
                            </span>
                          )}
                        </div>
                      </div>
                      <ScoreRing score={alt.score} size={38} strokeWidth={3} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
