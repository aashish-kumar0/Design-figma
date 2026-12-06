"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Search, Filter, ChevronDown, ChevronUp, SlidersHorizontal, X,
  Star, Heart, Award, ArrowRight, ArrowUpDown, Grid3X3, List,
  Leaf, Shield, Zap, TrendingDown, Check, ShoppingBag, MapPin,
  ChevronLeft, ChevronRight
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════════
   MOCK DATA
   ═══════════════════════════════════════════════════════════════════════════════ */

const SEARCH_RESULTS = [
  { id: "quaker-oats", name: "Premium Whole Grain Oats", brand: "QUAKER", category: "Food", score: 8.9, price: 175, originalPrice: 220, rating: 4.6, reviews: "23.4K", image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=400&fit=crop", badges: ["High Protein", "Low Sugar"], tag: "Best Value", platforms: ["Amazon", "Flipkart", "BigBasket"], matchReason: "Highest protein content in category", sponsored: false },
  { id: "saffola-oats", name: "Organic Rolled Oats", brand: "SAFFOLA", category: "Food", score: 7.2, price: 189, originalPrice: 245, rating: 4.3, reviews: "12.8K", image: "https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=400&h=400&fit=crop", badges: ["Vegan", "High Fiber"], tag: null, platforms: ["Amazon", "Flipkart"], matchReason: "Good fiber content, widely available", sponsored: false },
  { id: "kelloggs-muesli", name: "Fruit & Nut Muesli 750g", brand: "KELLOGG'S", category: "Food", score: 6.8, price: 289, originalPrice: 399, rating: 4.0, reviews: "9.8K", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=400&fit=crop", badges: ["Whole Grain"], tag: null, platforms: ["Amazon", "BigBasket"], matchReason: "Decent variety but higher sugar", sponsored: false },
  { id: "yogabar-muesli", name: "Almond + Dark Chocolate Muesli", brand: "YOGA BAR", category: "Food", score: 7.5, price: 349, originalPrice: 449, rating: 4.2, reviews: "6.1K", image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400&h=400&fit=crop", badges: ["Low GI", "No Palm Oil"], tag: null, platforms: ["Amazon", "Flipkart"], matchReason: "Lower glycemic index, better for diabetics", sponsored: false },
  { id: "true-elements", name: "Granola Honey & Almonds", brand: "TRUE ELEMENTS", category: "Food", score: 7.9, price: 269, originalPrice: 350, rating: 4.4, reviews: "11.2K", image: "https://images.unsplash.com/photo-1517093728432-a0440f8d45af?w=400&h=400&fit=crop", badges: ["Whole Grain", "FSSAI"], tag: "Editor's Pick", platforms: ["Amazon", "Flipkart", "BigBasket"], matchReason: "Best taste-to-health ratio", sponsored: false },
  { id: "bagrys-oats", name: "White Oats 1kg", brand: "BAGRY'S", category: "Food", score: 6.5, price: 165, originalPrice: 199, rating: 3.9, reviews: "5.4K", image: "https://images.unsplash.com/photo-1504308805006-0f7a5f1f0f71?w=400&h=400&fit=crop", badges: ["Budget Pick"], tag: null, platforms: ["Amazon"], matchReason: "Lowest price per serving", sponsored: false },
];

const SORT_OPTIONS = [
  { id: "relevance", label: "Most Relevant" },
  { id: "score_high", label: "Highest AI Score" },
  { id: "price_low", label: "Price: Low to High" },
  { id: "price_high", label: "Price: High to Low" },
  { id: "rating", label: "Best Rated" },
  { id: "reviews", label: "Most Reviewed" },
];

const FILTER_SECTIONS = [
  {
    title: "Health Score",
    key: "score",
    type: "range",
  },
  {
    title: "Price Range",
    key: "price",
    type: "range",
  },
  {
    title: "Platforms",
    key: "platforms",
    type: "checkbox",
    options: ["Amazon", "Flipkart", "BigBasket", "Myntra", "Nykaa", "Meesho"],
  },
  {
    title: "Dietary",
    key: "dietary",
    type: "checkbox",
    options: ["Vegan", "Gluten-Free", "Diabetic Safe", "Low Sugar", "High Protein", "Organic"],
  },
  {
    title: "Rating",
    key: "rating",
    type: "rating",
  },
  {
    title: "Brand",
    key: "brand",
    type: "checkbox",
    options: ["Quaker", "Saffola", "Kellogg's", "Yoga Bar", "True Elements", "Bagry's"],
  },
];

function getScoreColor(score) {
  if (score >= 8) return "var(--score-high)";
  if (score >= 6) return "var(--score-mid)";
  return "var(--score-low)";
}

/* ═══════════════════════════════════════════════════════════════════════════════
   FILTER SIDEBAR
   ═══════════════════════════════════════════════════════════════════════════════ */

function FilterSidebar({ filters, setFilters }) {
  const [expanded, setExpanded] = useState({ score: true, price: true, platforms: true, dietary: true, rating: false, brand: false });

  function toggleExpand(key) {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  }

  function toggleFilter(key, value) {
    setFilters(prev => {
      const arr = prev[key] || [];
      return { ...prev, [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value] };
    });
  }

  return (
    <aside style={{
      width: 260, flexShrink: 0,
      position: "sticky", top: 80, alignSelf: "flex-start",
      maxHeight: "calc(100vh - 100px)", overflowY: "auto",
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: 18,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <SlidersHorizontal size={16} color="var(--text-primary)" />
          <h3 style={{ fontSize: 15, fontWeight: 600 }}>Filters</h3>
        </div>
        <button onClick={() => setFilters({})} style={{
          background: "none", border: "none", cursor: "pointer",
          fontSize: 12, color: "var(--accent-primary)", fontWeight: 500,
          fontFamily: "var(--font-body)",
        }}>Clear all</button>
      </div>

      {FILTER_SECTIONS.map((section) => (
        <div key={section.key} style={{
          borderBottom: "1px solid var(--border-subtle)", marginBottom: 8,
        }}>
          <button onClick={() => toggleExpand(section.key)} style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
            background: "none", border: "none", cursor: "pointer",
            padding: "12px 0 10px", textAlign: "left",
          }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", fontFamily: "var(--font-body)" }}>
              {section.title}
            </span>
            {expanded[section.key] ? <ChevronUp size={14} color="var(--text-muted)" /> : <ChevronDown size={14} color="var(--text-muted)" />}
          </button>

          {expanded[section.key] && (
            <div style={{ paddingBottom: 14 }}>
              {section.type === "checkbox" && section.options.map((opt) => {
                const checked = (filters[section.key] || []).includes(opt);
                return (
                  <label key={opt} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "5px 0", cursor: "pointer", fontSize: 13, color: "var(--text-body)",
                  }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: 4,
                      border: `1.5px solid ${checked ? "var(--accent-primary)" : "var(--border-strong)"}`,
                      background: checked ? "var(--accent-primary)" : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "var(--ease-default)", flexShrink: 0,
                    }}>
                      {checked && <Check size={12} color="white" strokeWidth={3} />}
                    </div>
                    <input type="checkbox" checked={checked} onChange={() => toggleFilter(section.key, opt)}
                      style={{ display: "none" }} />
                    <span>{opt}</span>
                  </label>
                );
              })}
              {section.type === "range" && section.key === "score" && (
                <div style={{ padding: "4px 0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}>Min: 0</span>
                    <span style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}>Max: 10</span>
                  </div>
                  <input type="range" min="0" max="10" step="0.5" defaultValue="0" style={{
                    width: "100%", accentColor: "var(--accent-primary)",
                  }} />
                </div>
              )}
              {section.type === "range" && section.key === "price" && (
                <div style={{ display: "flex", gap: 8, padding: "4px 0" }}>
                  <input placeholder="₹ Min" style={{
                    flex: 1, padding: "8px 12px", border: "1px solid var(--border-medium)",
                    borderRadius: "var(--radius-xs)", fontSize: 13, fontFamily: "var(--font-ui)",
                    outline: "none", background: "var(--bg-input)",
                  }} />
                  <span style={{ color: "var(--text-muted)", lineHeight: "36px" }}>–</span>
                  <input placeholder="₹ Max" style={{
                    flex: 1, padding: "8px 12px", border: "1px solid var(--border-medium)",
                    borderRadius: "var(--radius-xs)", fontSize: 13, fontFamily: "var(--font-ui)",
                    outline: "none", background: "var(--bg-input)",
                  }} />
                </div>
              )}
              {section.type === "rating" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "4px 0" }}>
                  {[4, 3, 2].map(min => (
                    <label key={min} style={{
                      display: "flex", alignItems: "center", gap: 10, cursor: "pointer", padding: "4px 0",
                    }}>
                      <div style={{
                        width: 16, height: 16, borderRadius: "50%",
                        border: "2px solid var(--border-strong)",
                      }} />
                      <div style={{ display: "flex", gap: 1 }}>
                        {[1,2,3,4,5].map(s => <Star key={s} size={12} fill={s <= min ? "#DAA520" : "none"} stroke={s <= min ? "#DAA520" : "var(--border-strong)"} strokeWidth={1.5} />)}
                      </div>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>& up</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </aside>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   SEARCH RESULT CARD
   ═══════════════════════════════════════════════════════════════════════════════ */

function SearchResultCard({ product, viewMode }) {
  const [hovered, setHovered] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  if (viewMode === "list") {
    return (
      <Link href={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{
          background: "var(--bg-surface)",
          border: `1px solid ${hovered ? "var(--border-active)" : "var(--border-default)"}`,
          borderRadius: "var(--radius-lg)", padding: 18,
          display: "flex", gap: 20, transition: "all 0.2s ease",
          boxShadow: hovered ? "var(--shadow-md)" : "none",
        }}>
          <div style={{
            width: 140, height: 140, background: "var(--bg-muted)",
            borderRadius: "var(--radius-sm)", flexShrink: 0,
            display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
          }}>
            <img src={product.image} alt={product.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{product.brand}</div>
                  <div style={{ fontSize: 17, fontWeight: 500, color: "var(--text-primary)", marginTop: 2, marginBottom: 6 }}>{product.name}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%",
                    border: `3px solid ${getScoreColor(product.score)}20`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "var(--font-ui)", fontSize: 15, fontWeight: 700,
                    color: getScoreColor(product.score),
                  }}>{product.score}</div>
                  <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setWishlisted(!wishlisted); }}
                    style={{ background: "none", border: "none", cursor: "pointer" }}>
                    <Heart size={18} fill={wishlisted ? "#DC4B4B" : "none"} stroke={wishlisted ? "#DC4B4B" : "var(--text-muted)"} strokeWidth={2} />
                  </button>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
                {product.badges.map(b => (
                  <span key={b} style={{ fontSize: 10, padding: "3px 10px", borderRadius: "var(--radius-pill)", background: "var(--accent-light)", color: "var(--accent-primary)", fontFamily: "var(--font-ui)", fontWeight: 600 }}>{b}</span>
                ))}
                {product.tag && (
                  <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: "var(--radius-pill)", background: "var(--accent-primary)", color: "white", fontFamily: "var(--font-ui)", fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}>
                    <Award size={10} /> {product.tag}
                  </span>
                )}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                {[1,2,3,4,5].map(s => <Star key={s} size={11} fill={s <= Math.round(product.rating) ? "#DAA520" : "none"} stroke={s <= Math.round(product.rating) ? "#DAA520" : "var(--border-strong)"} strokeWidth={1.5} />)}
                <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}>{product.rating} ({product.reviews})</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontSize: 22, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-primary)" }}>₹{product.price.toLocaleString("en-IN")}</span>
                <span style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "line-through" }}>₹{product.originalPrice.toLocaleString("en-IN")}</span>
                <span style={{ fontSize: 12, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--score-high)" }}>{discount}% off</span>
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                {product.platforms.map(p => (
                  <span key={p} style={{ fontSize: 10, padding: "3px 9px", borderRadius: "var(--radius-pill)", background: "var(--bg-input)", color: "var(--text-secondary)", fontFamily: "var(--font-ui)", fontWeight: 500 }}>{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{
        background: "var(--bg-surface)",
        border: `1px solid ${hovered ? "var(--border-active)" : "var(--border-default)"}`,
        borderRadius: "var(--radius-lg)", overflow: "hidden",
        boxShadow: hovered ? "var(--shadow-card-hover)" : "none",
        transform: hovered ? "translateY(-2px)" : "none",
        transition: "all 0.25s ease",
      }}>
        <div style={{ height: 180, background: "var(--bg-muted)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <img src={product.image} alt={product.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
          <div style={{ position: "absolute", top: 10, right: 10, width: 36, height: 36, borderRadius: "50%", background: `${getScoreColor(product.score)}15`, border: `2px solid ${getScoreColor(product.score)}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-ui)", fontSize: 12, fontWeight: 700, color: getScoreColor(product.score) }}>{product.score}</div>
        </div>
        <div style={{ padding: "14px 16px 16px" }}>
          <div style={{ fontSize: 10, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>{product.brand}</div>
          <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)", marginBottom: 8, minHeight: 40 }}>{product.name}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ fontSize: 18, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-primary)" }}>₹{product.price.toLocaleString("en-IN")}</span>
            <span style={{ fontSize: 12, color: "var(--text-muted)", textDecoration: "line-through" }}>₹{product.originalPrice.toLocaleString("en-IN")}</span>
            <span style={{ fontSize: 11, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--score-high)" }}>{discount}%</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   SEARCH PAGE
   ═══════════════════════════════════════════════════════════════════════════════ */

export default function SearchPage() {
  const [query, setQuery] = useState("oats");
  const [viewMode, setViewMode] = useState("list");
  const [sortBy, setSortBy] = useState("relevance");
  const [showSort, setShowSort] = useState(false);
  const [filters, setFilters] = useState({});
  const [searchTime] = useState(0.42);

  const activeFiltersCount = Object.values(filters).flat().filter(Boolean).length;

  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg-page)", minHeight: "100vh" }}>
        {/* Search header */}
        <div style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border-default)", padding: "16px 0" }}>
          <div className="section" style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, background: "var(--bg-input)", borderRadius: "var(--radius-pill)", padding: "0 18px", height: 44, border: "1px solid var(--border-medium)" }}>
              <Search size={16} color="var(--text-muted)" />
              <input value={query} onChange={e => setQuery(e.target.value)} style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-body)" }} />
              {query && <button onClick={() => setQuery("")} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={14} color="var(--text-muted)" /></button>}
            </div>
            <button className="btn-primary" style={{ height: 44, padding: "0 24px", fontSize: 14 }}>Search</button>
          </div>
        </div>

        {/* Results bar */}
        <div style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border-subtle)", padding: "10px 0" }}>
          <div className="section" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <strong style={{ color: "var(--text-primary)" }}>{SEARCH_RESULTS.length} results</strong> for "<strong style={{ color: "var(--accent-primary)" }}>{query}</strong>" in Food & Grocery · {searchTime}s
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ position: "relative" }}>
                <button onClick={() => setShowSort(!showSort)} style={{
                  display: "flex", alignItems: "center", gap: 6, background: "none",
                  border: "1px solid var(--border-medium)", borderRadius: "var(--radius-sm)",
                  padding: "6px 14px", fontSize: 12, fontFamily: "var(--font-ui)",
                  cursor: "pointer", color: "var(--text-body)",
                }}>
                  <ArrowUpDown size={13} />
                  {SORT_OPTIONS.find(s => s.id === sortBy)?.label}
                  <ChevronDown size={12} />
                </button>
                {showSort && (
                  <div style={{
                    position: "absolute", top: "100%", right: 0, marginTop: 4,
                    background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                    borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-lg)",
                    padding: "4px 0", zIndex: 50, minWidth: 180,
                  }}>
                    {SORT_OPTIONS.map(opt => (
                      <button key={opt.id} onClick={() => { setSortBy(opt.id); setShowSort(false); }} style={{
                        display: "block", width: "100%", padding: "8px 16px", textAlign: "left",
                        background: sortBy === opt.id ? "var(--accent-light)" : "transparent",
                        border: "none", cursor: "pointer",
                        fontSize: 13, color: sortBy === opt.id ? "var(--accent-primary)" : "var(--text-body)",
                        fontWeight: sortBy === opt.id ? 500 : 400,
                        fontFamily: "var(--font-body)",
                      }}>{opt.label}</button>
                    ))}
                  </div>
                )}
              </div>
              <div style={{ display: "flex", border: "1px solid var(--border-medium)", borderRadius: "var(--radius-sm)", overflow: "hidden" }}>
                <button onClick={() => setViewMode("grid")} style={{ width: 32, height: 32, background: viewMode === "grid" ? "var(--accent-light)" : "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Grid3X3 size={14} color={viewMode === "grid" ? "var(--accent-primary)" : "var(--text-muted)"} />
                </button>
                <button onClick={() => setViewMode("list")} style={{ width: 32, height: 32, background: viewMode === "list" ? "var(--accent-light)" : "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: "1px solid var(--border-medium)" }}>
                  <List size={14} color={viewMode === "list" ? "var(--accent-primary)" : "var(--text-muted)"} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="section" style={{ display: "flex", gap: 32, paddingTop: 28, paddingBottom: 80 }}>
          <FilterSidebar filters={filters} setFilters={setFilters} />
          <div style={{ flex: 1 }}>
            {/* Active filters */}
            {activeFiltersCount > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
                {Object.entries(filters).map(([key, values]) =>
                  (Array.isArray(values) ? values : []).map(val => (
                    <span key={`${key}-${val}`} style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      background: "var(--accent-lighter)", border: "1px solid var(--accent-border)",
                      borderRadius: "var(--radius-pill)", padding: "4px 12px",
                      fontSize: 11, fontWeight: 500, color: "var(--accent-primary)",
                      fontFamily: "var(--font-ui)",
                    }}>
                      {val}
                      <X size={11} style={{ cursor: "pointer" }} onClick={() => setFilters(prev => ({ ...prev, [key]: (prev[key] || []).filter(v => v !== val) }))} />
                    </span>
                  ))
                )}
                <button onClick={() => setFilters({})} style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-ui)",
                  textDecoration: "underline",
                }}>Clear all</button>
              </div>
            )}

            {/* AI suggestion */}
            <div style={{
              background: "var(--accent-lighter)", border: "1px solid var(--accent-border)",
              borderRadius: "var(--radius-md)", padding: "14px 18px",
              marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 12,
            }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--accent-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                <Leaf size={14} color="white" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--accent-dark)", marginBottom: 3 }}>
                  CartIQ AI Recommendation
                </div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7 }}>
                  Based on your health profile (weight loss goal, no gluten sensitivity), <strong>Quaker Premium Whole Grain Oats</strong> offers the best protein-to-calorie ratio at the lowest price point. It scored 8.9/10 with 2× more protein than Saffola at ₹14 less.
                </div>
              </div>
            </div>

            {/* Results */}
            <div style={{
              display: viewMode === "grid" ? "grid" : "flex",
              gridTemplateColumns: viewMode === "grid" ? "repeat(3, 1fr)" : undefined,
              flexDirection: viewMode === "list" ? "column" : undefined,
              gap: viewMode === "grid" ? 16 : 12,
            }}>
              {SEARCH_RESULTS.map(product => (
                <SearchResultCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>

            {/* Pagination */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: 4, marginTop: 40,
            }}>
              <button style={{
                width: 36, height: 36, borderRadius: "var(--radius-sm)",
                background: "none", border: "1px solid var(--border-medium)",
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <ChevronLeft size={16} color="var(--text-muted)" />
              </button>
              {[1, 2, 3, 4, 5].map(page => (
                <button key={page} style={{
                  width: 36, height: 36, borderRadius: "var(--radius-sm)",
                  background: page === 1 ? "var(--accent-primary)" : "none",
                  border: page === 1 ? "none" : "1px solid var(--border-medium)",
                  color: page === 1 ? "white" : "var(--text-body)",
                  cursor: "pointer", fontSize: 13, fontWeight: 500,
                  fontFamily: "var(--font-ui)",
                }}>
                  {page}
                </button>
              ))}
              <button style={{
                width: 36, height: 36, borderRadius: "var(--radius-sm)",
                background: "none", border: "1px solid var(--border-medium)",
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <ChevronRight size={16} color="var(--text-muted)" />
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
