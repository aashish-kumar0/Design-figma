"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Search, Star, Heart, ChevronRight, ChevronDown, ChevronUp, Sparkles, ShoppingBag,
  Zap, Shield, TrendingDown, BarChart3, Leaf, ArrowRight, ArrowDown,
  Check, Activity, Eye, Award, Users, Clock, Play, Quote,
  Monitor, Smartphone, Chrome, Filter, X, MapPin, Globe,
  Package, ChevronLeft, Bell, Cpu
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ═══════════════════════════════════════════════════════════════════════════════
   MOCK DATA
   ═══════════════════════════════════════════════════════════════════════════════ */

const PRODUCTS = [
  {
    id: "saffola-oats", name: "Organic Rolled Oats", brand: "SAFFOLA", category: "food",
    image: "https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=480&h=480&fit=crop&auto=format",
    score: 7.2, price: 189, originalPrice: 245, platforms: ["Amazon", "Flipkart"],
    rating: 4.3, reviews: "12.8K", badges: ["Vegan", "High Fiber"], tag: null,
  },
  {
    id: "quaker-oats", name: "Premium Whole Grain Oats", brand: "QUAKER", category: "food",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=480&h=480&fit=crop&auto=format",
    score: 8.9, price: 175, originalPrice: 220, platforms: ["Amazon", "Flipkart", "BigBasket"],
    rating: 4.6, reviews: "23.4K", badges: ["High Protein", "Low Sugar"], tag: "Best Value",
  },
  {
    id: "minimalist-sunscreen", name: "Mineral Sunscreen SPF 50", brand: "MINIMALIST", category: "skincare",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=480&h=480&fit=crop&auto=format",
    score: 9.1, price: 299, originalPrice: 450, platforms: ["Amazon", "Nykaa"],
    rating: 4.5, reviews: "8.9K", badges: ["No Parabens", "Derma Tested"], tag: "Healthiest",
  },
  {
    id: "boat-headphones", name: "Rockerz 450 Headphones", brand: "BOAT", category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=480&h=480&fit=crop&auto=format",
    score: 7.8, price: 1499, originalPrice: 2990, platforms: ["Amazon", "Flipkart"],
    rating: 4.2, reviews: "45.6K", badges: ["15hr Battery", "Fast Charge"], tag: null,
  },
  {
    id: "mamaearth-facewash", name: "Vitamin C Face Wash", brand: "MAMAEARTH", category: "skincare",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=480&h=480&fit=crop&auto=format",
    score: 6.4, price: 249, originalPrice: 349, platforms: ["Amazon", "Flipkart", "Nykaa"],
    rating: 4.1, reviews: "34.5K", badges: ["Natural Origin"], tag: null,
  },
  {
    id: "kelloggs-muesli", name: "Fruit & Nut Muesli", brand: "KELLOGG'S", category: "food",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=480&h=480&fit=crop&auto=format",
    score: 6.8, price: 289, originalPrice: 399, platforms: ["Amazon", "BigBasket"],
    rating: 4.0, reviews: "9.8K", badges: ["Whole Grain"], tag: null,
  },
  {
    id: "sony-earbuds", name: "WF-1000XM5 Earbuds", brand: "SONY", category: "electronics",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=480&h=480&fit=crop&auto=format",
    score: 9.3, price: 19990, originalPrice: 24990, platforms: ["Amazon", "Flipkart", "Croma"],
    rating: 4.7, reviews: "18.2K", badges: ["ANC", "LDAC"], tag: "Editor's Pick",
  },
  {
    id: "cetaphil-moisturizer", name: "Moisturizing Cream 250ml", brand: "CETAPHIL", category: "skincare",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=480&h=480&fit=crop&auto=format",
    score: 8.4, price: 625, originalPrice: 899, platforms: ["Amazon", "Nykaa", "Flipkart"],
    rating: 4.4, reviews: "15.7K", badges: ["Fragrance Free", "Derma Tested"], tag: null,
  },
];

const CATEGORIES = [
  { id: "all", label: "All Products", icon: ShoppingBag },
  { id: "food", label: "Nutrition", icon: Leaf },
  { id: "electronics", label: "Electronics", icon: Zap },
  { id: "skincare", label: "Skincare", icon: Shield },
];

const TESTIMONIALS = [
  {
    name: "Dr. Priya Sharma",
    role: "Nutritionist, Delhi",
    avatar: "PS",
    text: "CartIQ completely changed how I recommend products to my clients. The ingredient analysis is spot-on — it catches things I might miss during a quick label read. The sugar and sodium breakdowns alone are worth it.",
    rating: 5,
    color: "#3B5E35",
  },
  {
    name: "Rahul Mehta",
    role: "Tech YouTuber, 420K subs",
    avatar: "RM",
    text: "I use CartIQ before every electronics review. The spec-for-spec comparison across Flipkart and Amazon prices saves me hours of research. My audience trusts the data because it's real-time, not sponsored.",
    rating: 5,
    color: "#B8860B",
  },
  {
    name: "Sneha Reddy",
    role: "Skincare Blogger, Hyderabad",
    avatar: "SR",
    text: "Finally someone built this. I was comparing Nykaa and Amazon ingredient lists manually for years. CartIQ flags parabens, sulfates, and allergens instantly. The safety scoring is genuinely useful.",
    rating: 5,
    color: "#5A8C52",
  },
  {
    name: "Amit Joshi",
    role: "Household Buyer, Mumbai",
    avatar: "AJ",
    text: "Saved ₹3,200 last month just on groceries. The price history chart revealed my usual brand of oats had a fake discount during the sale. Switched to a better alternative CartIQ suggested — 2× more protein, ₹14 cheaper.",
    rating: 5,
    color: "#A0522D",
  },
];

const PRICING_PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "/forever",
    description: "Perfect for occasional shoppers",
    features: [
      "5 product analyses per day",
      "Basic nutrition scores",
      "Price comparison (2 platforms)",
      "Community support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "₹149",
    period: "/month",
    description: "For health-conscious families",
    features: [
      "Unlimited product analyses",
      "Full ingredient safety reports",
      "6-platform price comparison",
      "Price drop alerts (10 products)",
      "AI-personalized verdicts",
      "Search history & wishlist",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Business",
    price: "₹499",
    period: "/month",
    description: "For creators & professionals",
    features: [
      "Everything in Pro",
      "API access (1000 calls/day)",
      "Bulk comparison reports",
      "White-label embeds",
      "Dedicated account manager",
      "Custom health profiles",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const FAQS = [
  {
    q: "How does CartIQ compare prices across platforms?",
    a: "We use real-time data aggregation from Amazon, Flipkart, Myntra, Nykaa, Meesho, and BigBasket. Prices are refreshed every 30 minutes during peak hours and every 2 hours otherwise. Our 6-month price history helps you identify fake discounts during sales events.",
  },
  {
    q: "How accurate is the AI ingredient analysis?",
    a: "Our RAG pipeline uses GPT-4o combined with the EWG Skin Deep database and FSSAI records. Accuracy is 98.2% for common food additives and 96.8% for skincare ingredients. We flag any uncertainty and always link to the original source.",
  },
  {
    q: "Is my health data shared with anyone?",
    a: "Absolutely not. Your health goals, dietary restrictions, and skin type data are encrypted at rest and never shared with third parties. We use this information only to personalize your AI verdicts. You can delete your profile data anytime from Settings.",
  },
  {
    q: "Can I use CartIQ for electronics and gadgets?",
    a: "Yes! For electronics, we compare specs (processor, battery, display), benchmark scores, user reviews, and real-time prices. Our AI evaluates value-for-money by weighing performance against price point in the Indian market.",
  },
  {
    q: "Do you have a browser extension?",
    a: "Our Chrome extension is currently in beta. It shows a CartIQ score badge and quick price comparison when you visit any product page on Amazon or Flipkart. Join the waitlist from your account settings.",
  },
];

const PLATFORM_NAMES = ["Amazon", "Flipkart", "Myntra", "Nykaa", "BigBasket", "Meesho"];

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
   INTERSECTION OBSERVER HOOK
   ═══════════════════════════════════════════════════════════════════════════════ */

function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); observer.disconnect(); }
    }, { threshold: 0.15, ...options });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

/* ═══════════════════════════════════════════════════════════════════════════════
   ANIMATED COUNTER
   ═══════════════════════════════════════════════════════════════════════════════ */

function AnimatedCount({ target, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView();
  const started = useRef(false);
  useEffect(() => {
    if (inView && !started.current) {
      started.current = true;
      let current = 0;
      const steps = 50;
      const inc = target / steps;
      const iv = setInterval(() => {
        current += inc;
        if (current >= target) { setCount(target); clearInterval(iv); }
        else setCount(Math.round(current));
      }, 30);
    }
  }, [inView, target]);
  return <span ref={ref}>{prefix}{count.toLocaleString("en-IN")}{suffix}</span>;
}

/* ═══════════════════════════════════════════════════════════════════════════════
   SCORE RING
   ═══════════════════════════════════════════════════════════════════════════════ */

function ScoreRing({ score, size = 48, strokeWidth = 4 }) {
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 10) * circumference;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} className="score-ring-bg" strokeWidth={strokeWidth} />
        <circle cx={size/2} cy={size/2} r={r} className="score-ring-fill"
          stroke={getScoreColor(score)} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-ui)", fontSize: size * 0.32, fontWeight: 600, color: getScoreColor(score),
      }}>{score}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════════════════════════════════ */

function HeroSection() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Minimalist Sunscreen SPF 50";
  const [showResults, setShowResults] = useState(false);
  const [heroRef, heroInView] = useInView();

  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const iv = setInterval(() => {
        if (i <= fullText.length) { setTypedText(fullText.slice(0, i)); i++; }
        else { clearInterval(iv); setTimeout(() => setShowResults(true), 300); }
      }, 55);
      return () => clearInterval(iv);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={heroRef} style={{
      background: "var(--bg-hero-gradient)", position: "relative", overflow: "hidden",
      padding: "72px 0 88px",
    }}>
      <div style={{
        position: "absolute", top: -180, right: -120, width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,94,53,0.07) 0%, transparent 70%)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: -100, left: -80, width: 350, height: 350, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,94,53,0.05) 0%, transparent 70%)", pointerEvents: "none",
      }} />

      <div className="section grid-hero" style={{
        display: "grid", gridTemplateColumns: "52% 48%", alignItems: "center", gap: 40,
      }}>
        <div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "var(--accent-light)", border: "1px solid var(--accent-border)",
            borderRadius: "var(--radius-pill)", padding: "6px 16px", marginBottom: 24,
            opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
            <Sparkles size={14} color="var(--accent-primary)" />
            <span style={{
              fontFamily: "var(--font-ui)", fontSize: 12, fontWeight: 600,
              color: "var(--accent-primary)", textTransform: "uppercase", letterSpacing: "0.06em",
            }}>Powered by GPT-4o & RAG Pipeline</span>
          </div>

          <h1 className="hero-title" style={{
            fontFamily: "var(--font-display)", fontSize: 54, fontWeight: 500,
            lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 22, maxWidth: 520,
            opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(24px)",
            transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
          }}>
            Know exactly what{" "}
            <span style={{
              background: "linear-gradient(135deg, var(--accent-primary), #5A8C52, #7CB572)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundSize: "200% 200%", animation: "gradientShift 4s ease infinite",
            }}>you're buying.</span>
          </h1>

          <p style={{
            fontFamily: "var(--font-body)", fontSize: 17, color: "var(--text-secondary)",
            lineHeight: 1.8, marginBottom: 32, maxWidth: 480,
            opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
          }}>
            CartIQ analyses nutrition, ingredients, specs, and real prices across
            Amazon, Flipkart & more — then gives you a personalized AI
            recommendation in seconds.
          </p>

          {/* Search bar (hero version) */}
          <div style={{
            display: "flex", gap: 0, marginBottom: 32,
            opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
          }}>
            <div style={{
              flex: 1, display: "flex", alignItems: "center", gap: 12,
              background: "var(--bg-surface)", border: "1.5px solid var(--border-medium)",
              borderRadius: "var(--radius-pill) 0 0 var(--radius-pill)",
              padding: "0 22px", height: 54,
              boxShadow: "var(--shadow-sm)",
            }}>
              <Search size={18} color="var(--text-muted)" />
              <input placeholder="Try 'protein powder', 'wireless earbuds', 'vitamin C serum'..." style={{
                flex: 1, border: "none", outline: "none", background: "transparent",
                fontFamily: "var(--font-body)", fontSize: 15, color: "var(--text-body)",
              }} />
            </div>
            <button className="btn-primary" style={{
              borderRadius: "0 var(--radius-pill) var(--radius-pill) 0",
              padding: "0 28px", height: 54, boxShadow: "none",
              borderLeft: "none",
            }}>
              Analyse <ArrowRight size={16} />
            </button>
          </div>

          {/* Trust row */}
          <div style={{
            display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap",
            opacity: heroInView ? 1 : 0, transform: heroInView ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: -6 }}>
              {["AS", "PK", "SR", "RM"].map((a, i) => (
                <div key={a} style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: `hsl(${120 + i * 40}, 25%, ${75 - i * 5}%)`,
                  border: "2px solid var(--bg-page)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 10, fontWeight: 700, fontFamily: "var(--font-ui)",
                  color: `hsl(${120 + i * 40}, 25%, 30%)`,
                  marginLeft: i > 0 ? -8 : 0, zIndex: 4 - i,
                }} />
              ))}
              <span style={{ fontSize: 13, color: "var(--text-secondary)", marginLeft: 8 }}>
                <strong style={{ color: "var(--text-primary)" }}>52,847</strong> shoppers trust CartIQ
              </span>
            </div>
            <div style={{ width: 1, height: 20, background: "var(--border-medium)" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {[1,2,3,4,5].map(s => <Star key={s} size={13} fill="#DAA520" stroke="#DAA520" strokeWidth={1} />)}
              <span style={{ fontSize: 13, color: "var(--text-secondary)", marginLeft: 4 }}>4.8/5 rating</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Live mockup */}
        <div className="hide-tablet" style={{ position: "relative" }}>
          <div className="animate-float-slow" style={{
            background: "var(--bg-surface)", border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-xl)",
            overflow: "hidden", width: "100%", maxWidth: 440, marginLeft: "auto",
          }}>
            <div style={{
              padding: "14px 18px", borderBottom: "1px solid var(--border-subtle)",
              display: "flex", alignItems: "center", gap: 10,
              background: "var(--bg-input)",
            }}>
              <div style={{ display: "flex", gap: 5 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF6058" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28CA42" }} />
              </div>
              <div style={{
                flex: 1, display: "flex", alignItems: "center", gap: 8,
                background: "var(--bg-surface)", borderRadius: "var(--radius-xs)",
                padding: "5px 12px", fontSize: 12, color: "var(--text-muted)",
                fontFamily: "var(--font-ui)",
              }}>
                <Search size={12} />
                {typedText}
                <span className="shimmer-cursor" style={{
                  display: "inline-block", width: 1.5, height: 14,
                  background: "var(--accent-primary)", marginLeft: 1, verticalAlign: "text-bottom",
                }} />
              </div>
            </div>

            <div style={{
              opacity: showResults ? 1 : 0,
              transform: showResults ? "translateY(0)" : "translateY(8px)",
              transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)", padding: 18,
            }}>
              <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
                <div style={{
                  width: 56, height: 56, background: "var(--bg-muted)",
                  borderRadius: "var(--radius-xs)", padding: 6, flexShrink: 0,
                }}>
                  <img src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=120&h=120&fit=crop&auto=format"
                    alt="Product" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 9, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--font-ui)" }}>MINIMALIST</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>Mineral Sunscreen SPF 50</div>
                  <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                    {["No Parabens", "Derma Tested"].map(b => (
                      <span key={b} style={{
                        fontSize: 9, padding: "2px 8px", borderRadius: "var(--radius-pill)",
                        background: "var(--accent-light)", color: "var(--accent-primary)",
                        fontFamily: "var(--font-ui)", fontWeight: 600,
                      }}>{b}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Safety meter */}
              <div style={{
                background: "var(--bg-input)", borderRadius: "var(--radius-sm)",
                padding: 12, marginBottom: 12,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-secondary)", fontFamily: "var(--font-ui)" }}>Ingredient Safety</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "var(--score-high)", fontFamily: "var(--font-ui)" }}>96/100</span>
                </div>
                <div style={{ height: 6, background: "var(--border-subtle)", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", width: "96%", borderRadius: 3,
                    background: "linear-gradient(90deg, var(--accent-primary), #5A8C52)",
                    transition: "width 1.5s cubic-bezier(0.16, 1, 0.3, 1)",
                  }} />
                </div>
              </div>

              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "10px 12px", background: "var(--accent-lighter)", borderRadius: "var(--radius-sm)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <ScoreRing score={9.1} size={34} strokeWidth={3} />
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "var(--accent-primary)" }}>Excellent</div>
                    <div style={{ fontSize: 9, color: "var(--text-muted)" }}>Top 5% in category</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-ui)" }}>₹299</div>
                  <div style={{ fontSize: 9, color: "var(--score-high)", fontWeight: 600 }}>34% off on Amazon</div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="animate-float" style={{
            position: "absolute", bottom: -12, left: -10,
            background: "var(--bg-surface)", border: "1px solid var(--accent-border)",
            borderRadius: "var(--radius-md)", padding: "9px 14px",
            boxShadow: "var(--shadow-md)", display: "flex", alignItems: "center", gap: 7,
            opacity: showResults ? 1 : 0, transition: "opacity 0.5s ease 0.5s",
          }}>
            <div className="pulse-dot" style={{
              width: 7, height: 7, borderRadius: "50%", background: "var(--accent-primary)",
            }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: "var(--accent-primary)" }}>
              AI verdict: Safe to buy ✓
            </span>
          </div>

          <div className="animate-float" style={{
            position: "absolute", top: 20, left: -30,
            background: "var(--bg-surface)", border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-md)", padding: "8px 14px",
            boxShadow: "var(--shadow-sm)", display: "flex", alignItems: "center", gap: 6,
            animationDelay: "1s",
            opacity: showResults ? 1 : 0, transition: "opacity 0.5s ease 0.8s",
          }}>
            <TrendingDown size={14} color="var(--score-high)" />
            <span style={{ fontSize: 11, fontWeight: 500, color: "var(--text-body)" }}>
              Lowest price in 3 months
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   PLATFORMS STRIP
   ═══════════════════════════════════════════════════════════════════════════════ */

function PlatformStrip() {
  return (
    <section style={{
      padding: "28px 0", borderBottom: "1px solid var(--border-subtle)", background: "var(--bg-surface)",
    }}>
      <div className="section" style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 48, flexWrap: "wrap",
      }}>
        <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-ui)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
          Data from
        </span>
        {PLATFORM_NAMES.map((name) => (
          <span key={name} style={{
            fontSize: 15, fontWeight: 600, color: "var(--text-muted)",
            fontFamily: "var(--font-body)", letterSpacing: "-0.01em",
            opacity: 0.5,
          }}>{name}</span>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   HOW IT WORKS
   ═══════════════════════════════════════════════════════════════════════════════ */

function HowItWorks() {
  const [ref, inView] = useInView();
  const steps = [
    { icon: Search, number: "01", title: "Search any product",
      description: "Type a product name in plain language. CartIQ auto-detects the category — food, electronics, or skincare — and fetches live data from 6+ Indian platforms.",
      detail: '"Minimalist Sunscreen" → Skincare & Beauty' },
    { icon: BarChart3, number: "02", title: "AI analyses everything",
      description: "Nutrition facts, ingredient safety, technical specs, and real-time prices — all cross-referenced and scored in under 10 seconds using our RAG pipeline.",
      detail: "Safety: 96/100 | SPF: 50 | ₹299 on Amazon" },
    { icon: Award, number: "03", title: "Get your personalized verdict",
      description: "A GPT-4o generated recommendation tailored to your skin type, health goals, and budget. Clear, cited, and actionable — not vague AI fluff.",
      detail: "BUY → No harmful ingredients, best price in 3 months" },
  ];

  return (
    <section ref={ref} id="how-it-works" style={{
      padding: "100px 0", background: "var(--bg-feature-gradient)",
    }}>
      <div className="section">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="pill" style={{ background: "var(--accent-light)", color: "var(--accent-primary)", marginBottom: 18 }}>
            <Activity size={14} /> How It Works
          </div>
          <h2 style={{ fontSize: 38, letterSpacing: "-0.025em", marginBottom: 12 }}>
            From search to decision in 10 seconds
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 520, margin: "0 auto" }}>
            Three steps. Zero tab-switching. No more 15-minute comparison sessions across multiple sites.
          </p>
        </div>

        <div className="grid-steps" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20,
        }}>
          {steps.map((step, i) => (
            <div key={step.number} style={{
              background: "var(--bg-surface)", border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-lg)", padding: "30px 28px",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(32px)",
              transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.12}s`,
              cursor: "default",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-active)"; e.currentTarget.style.boxShadow = "var(--shadow-card-hover)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-default)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                <div style={{
                  width: 48, height: 48, background: "var(--accent-light)", borderRadius: "var(--radius-md)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <step.icon size={22} color="var(--accent-primary)" strokeWidth={1.8} />
                </div>
                <span style={{
                  fontFamily: "var(--font-ui)", fontSize: 36, fontWeight: 700,
                  color: "var(--border-medium)", letterSpacing: "-0.03em",
                }}>{step.number}</span>
              </div>
              <h3 style={{ fontSize: 19, marginBottom: 10, fontWeight: 500 }}>{step.title}</h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: 18 }}>
                {step.description}
              </p>
              <div style={{
                background: "var(--bg-input)", borderRadius: "var(--radius-sm)",
                padding: "10px 14px", fontSize: 12, fontFamily: "var(--font-ui)",
                color: "var(--text-body)", letterSpacing: "0.01em",
                borderLeft: "3px solid var(--accent-primary)",
              }}>{step.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   FEATURES
   ═══════════════════════════════════════════════════════════════════════════════ */

function FeaturesShowcase() {
  const [ref, inView] = useInView();
  const features = [
    { icon: Leaf, title: "Nutrition & Ingredient Intelligence",
      body: "Full nutrition breakdown, ingredient safety scoring with EWG database cross-referencing, and health badges. Know if that \"natural\" label actually means anything.",
      highlights: ["Protein, carbs, sugar, fiber per serving", "Harmful additive detection (EWG Verified)", "Vegan / Gluten-Free / Diabetic-safe badges", "FSSAI compliance check"],
      color: "var(--score-high)" },
    { icon: TrendingDown, title: "Live Price Comparison & History",
      body: "Real-time prices across Amazon, Flipkart, Myntra, Nykaa, Meesho, and BigBasket. Interactive price history charts reveal fake discounts during sale events.",
      highlights: ["6-month price history with trend analysis", "Fake discount detector (MRP vs sale inflations)", "Price drop alerts with email & push notifications", "Per-unit cost normalization (₹/100g, ₹/ml)"],
      color: "var(--score-mid)" },
    { icon: Sparkles, title: "AI-Powered Personalized Verdicts",
      body: "GPT-4o generates a recommendation based on your health goals, skin type, and budget. Streamed live with cited data points — not vague AI opinions.",
      highlights: ["Personalized to your health/skin profile", "Cites nutrition facts & ingredient data", "Clear BUY / SKIP / BUY ALTERNATIVE verdict", "Explains reasoning in plain language"],
      color: "var(--accent-primary)" },
  ];

  return (
    <section ref={ref} style={{ padding: "100px 0", background: "var(--bg-page)" }}>
      <div className="section">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="pill" style={{ background: "var(--accent-light)", color: "var(--accent-primary)", marginBottom: 18 }}>
            <Eye size={14} /> Features
          </div>
          <h2 style={{ fontSize: 38, letterSpacing: "-0.025em", marginBottom: 12 }}>
            Everything you need, one search away
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 540, margin: "0 auto" }}>
            Category-specific deep analysis across food, electronics, and skincare products available in India.
          </p>
        </div>

        <div className="grid-3" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20,
        }}>
          {features.map((f, i) => (
            <div key={f.title} style={{
              background: "var(--bg-surface)", border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-lg)", padding: "30px 28px",
              display: "flex", flexDirection: "column",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(28px)",
              transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
              cursor: "default",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-active)"; e.currentTarget.style.boxShadow = "var(--shadow-card-hover)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-default)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{
                width: 52, height: 52, background: `${f.color}12`, borderRadius: "var(--radius-md)",
                display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22,
              }}>
                <f.icon size={24} color={f.color} strokeWidth={1.8} />
              </div>
              <h3 style={{ fontSize: 18, marginBottom: 10, fontWeight: 500 }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: 20 }}>
                {f.body}
              </p>
              <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
                {f.highlights.map((h) => (
                  <div key={h} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "var(--text-body)" }}>
                    <Check size={14} color={f.color} strokeWidth={2.5} style={{ marginTop: 2, flexShrink: 0 }} />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   SOCIAL PROOF BAR
   ═══════════════════════════════════════════════════════════════════════════════ */

function SocialProof() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ padding: "56px 0", background: "var(--accent-primary)" }}>
      <div className="section" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 28,
      }}>
        <div>
          <h3 style={{ fontSize: 22, color: "white", fontWeight: 500, marginBottom: 6 }}>
            Trusted by Indian shoppers
          </h3>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", margin: 0 }}>
            Helping consumers save money and make healthier, smarter purchases every day.
          </p>
        </div>
        <div style={{ display: "flex", gap: 44, flexWrap: "wrap" }}>
          {[
            { n: 52847, suffix: "+", label: "Active Users" },
            { n: 3, suffix: ".2M", label: "Products Indexed" },
            { n: 15, suffix: "L+", label: "Saved (₹)" },
            { n: 98, suffix: "%", label: "AI Accuracy" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-ui)", fontSize: 30, fontWeight: 700, color: "white" }}>
                {inView ? <AnimatedCount target={s.n} suffix={s.suffix} /> : `0${s.suffix}`}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   TESTIMONIALS
   ═══════════════════════════════════════════════════════════════════════════════ */

function Testimonials() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView();

  return (
    <section ref={ref} style={{ padding: "100px 0", background: "var(--bg-feature-gradient)" }}>
      <div className="section">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="pill" style={{ background: "var(--accent-light)", color: "var(--accent-primary)", marginBottom: 18 }}>
            <Quote size={14} /> Testimonials
          </div>
          <h2 style={{ fontSize: 38, letterSpacing: "-0.025em", marginBottom: 12 }}>
            What our users say
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 480, margin: "0 auto" }}>
            Real feedback from nutritionists, tech reviewers, beauty bloggers, and everyday shoppers.
          </p>
        </div>

        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{
            background: "var(--bg-surface)", border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)", padding: "40px 44px",
            boxShadow: "var(--shadow-md)", position: "relative",
            minHeight: 220,
            opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
            <div style={{
              position: "absolute", top: 24, right: 32,
              fontSize: 72, fontFamily: "Georgia, serif",
              color: "var(--accent-light)", lineHeight: 1, userSelect: "none",
            }}>"</div>

            <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
              {[1,2,3,4,5].map(s => <Star key={s} size={15} fill="#DAA520" stroke="#DAA520" strokeWidth={1} />)}
            </div>

            <p key={active} style={{
              fontSize: 17, color: "var(--text-body)", lineHeight: 1.8,
              fontStyle: "italic", marginBottom: 24,
              animation: "fadeIn 0.4s ease",
            }}>
              "{TESTIMONIALS[active].text}"
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                background: `${TESTIMONIALS[active].color}20`,
                border: `2px solid ${TESTIMONIALS[active].color}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, fontWeight: 700, fontFamily: "var(--font-ui)",
                color: TESTIMONIALS[active].color,
              }}>
                {TESTIMONIALS[active].avatar}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>
                  {TESTIMONIALS[active].name}
                </div>
                <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                  {TESTIMONIALS[active].role}
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
            {TESTIMONIALS.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} style={{
                width: i === active ? 28 : 8, height: 8,
                borderRadius: "var(--radius-pill)",
                background: i === active ? "var(--accent-primary)" : "var(--border-strong)",
                border: "none", cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   PRICING
   ═══════════════════════════════════════════════════════════════════════════════ */

function PricingSection() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ padding: "100px 0", background: "var(--bg-page)" }}>
      <div className="section">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="pill" style={{ background: "var(--accent-light)", color: "var(--accent-primary)", marginBottom: 18 }}>
            <Package size={14} /> Pricing
          </div>
          <h2 style={{ fontSize: 38, letterSpacing: "-0.025em", marginBottom: 12 }}>
            Simple, transparent pricing
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 480, margin: "0 auto" }}>
            Start free. Upgrade when you need unlimited analyses, personalized verdicts, and price alerts.
          </p>
        </div>

        <div className="grid-3" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20, maxWidth: 960, margin: "0 auto",
        }}>
          {PRICING_PLANS.map((plan, i) => (
            <div key={plan.name} style={{
              background: "var(--bg-surface)",
              border: plan.popular ? "2px solid var(--accent-primary)" : "1px solid var(--border-default)",
              borderRadius: "var(--radius-lg)", padding: "32px 28px",
              position: "relative",
              display: "flex", flexDirection: "column",
              opacity: inView ? 1 : 0,
              transform: inView ? (plan.popular ? "translateY(-8px)" : "translateY(0)") : "translateY(28px)",
              transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
              boxShadow: plan.popular ? "var(--shadow-lg)" : "none",
            }}>
              {plan.popular && (
                <div style={{
                  position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                  background: "var(--accent-primary)", color: "white",
                  padding: "4px 18px", borderRadius: "var(--radius-pill)",
                  fontSize: 11, fontWeight: 700, fontFamily: "var(--font-ui)",
                  textTransform: "uppercase", letterSpacing: "0.06em",
                }}>Most Popular</div>
              )}
              <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)", marginBottom: 6 }}>
                {plan.name}
              </div>
              <div style={{ marginBottom: 6 }}>
                <span style={{
                  fontSize: 40, fontWeight: 700, fontFamily: "var(--font-ui)",
                  color: "var(--text-primary)", letterSpacing: "-0.03em",
                }}>{plan.price}</span>
                <span style={{ fontSize: 14, color: "var(--text-muted)" }}>{plan.period}</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 24 }}>
                {plan.description}
              </p>
              <div style={{ flex: 1, marginBottom: 24 }}>
                {plan.features.map((f) => (
                  <div key={f} style={{
                    display: "flex", alignItems: "flex-start", gap: 8,
                    fontSize: 13, color: "var(--text-body)", marginBottom: 10,
                  }}>
                    <Check size={15} color="var(--accent-primary)" strokeWidth={2.5} style={{ marginTop: 1, flexShrink: 0 }} />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <button style={{
                width: "100%", height: 46,
                background: plan.popular ? "var(--accent-primary)" : "transparent",
                color: plan.popular ? "white" : "var(--accent-primary)",
                border: plan.popular ? "none" : "1.5px solid var(--accent-primary)",
                borderRadius: "var(--radius-md)",
                fontSize: 14, fontWeight: 600,
                fontFamily: "var(--font-body)",
                cursor: "pointer",
                transition: "var(--ease-default)",
                boxShadow: plan.popular ? "var(--shadow-accent)" : "none",
              }}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════════════════════════════════════ */

function FAQSection() {
  const [openId, setOpenId] = useState(0);
  const [ref, inView] = useInView();

  return (
    <section ref={ref} style={{ padding: "100px 0", background: "var(--bg-feature-gradient)" }}>
      <div className="section" style={{ maxWidth: 760, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="pill" style={{ background: "var(--accent-light)", color: "var(--accent-primary)", marginBottom: 18 }}>
            <Globe size={14} /> FAQ
          </div>
          <h2 style={{ fontSize: 38, letterSpacing: "-0.025em", marginBottom: 12 }}>
            Frequently asked questions
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {FAQS.map((faq, i) => (
            <div key={i} style={{
              background: "var(--bg-surface)", border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-md)", overflow: "hidden",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(16px)",
              transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.06}s`,
            }}>
              <button onClick={() => setOpenId(openId === i ? -1 : i)} style={{
                width: "100%", padding: "18px 22px",
                background: "transparent", border: "none",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                cursor: "pointer", textAlign: "left",
              }}>
                <span style={{
                  fontSize: 15, fontWeight: 500, color: "var(--text-primary)",
                  fontFamily: "var(--font-body)", lineHeight: 1.4, paddingRight: 16,
                }}>{faq.q}</span>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: openId === i ? "var(--accent-light)" : "var(--bg-input)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "var(--ease-default)", flexShrink: 0,
                }}>
                  {openId === i
                    ? <ChevronUp size={15} color="var(--accent-primary)" />
                    : <ChevronDown size={15} color="var(--text-muted)" />}
                </div>
              </button>
              {openId === i && (
                <div style={{
                  padding: "0 22px 20px",
                  animation: "fadeIn 0.3s ease",
                }}>
                  <p style={{
                    fontSize: 14, color: "var(--text-secondary)",
                    lineHeight: 1.8, margin: 0,
                    paddingTop: 2,
                    borderTop: "1px solid var(--border-subtle)",
                    paddingTop: 16,
                  }}>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   CATEGORY PILLS + PRODUCT CARD + GRID
   ═══════════════════════════════════════════════════════════════════════════════ */

function CategoryPills({ active, onChange }) {
  return (
    <div style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border-subtle)", padding: "14px 0" }}>
      <div className="section" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CATEGORIES.map((cat) => {
          const isActive = cat.id === active;
          const Icon = cat.icon;
          return (
            <button key={cat.id} onClick={() => onChange(cat.id)} style={{
              display: "flex", alignItems: "center", gap: 7,
              border: `1.5px solid ${isActive ? "var(--accent-primary)" : "var(--border-medium)"}`,
              background: isActive ? "var(--accent-light)" : "transparent",
              color: isActive ? "var(--accent-primary)" : "var(--text-secondary)",
              borderRadius: "var(--radius-pill)", padding: "9px 20px",
              fontSize: 14, fontWeight: isActive ? 500 : 400,
              fontFamily: "var(--font-body)", cursor: "pointer",
              transition: "var(--ease-default)",
            }}>
              <Icon size={15} strokeWidth={isActive ? 2.2 : 1.8} />
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ProductCard({ product, index }) {
  const [hovered, setHovered] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <Link href={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        style={{
          background: "var(--bg-surface)", border: `1px solid ${hovered ? "var(--border-active)" : "var(--border-default)"}`,
          borderRadius: "var(--radius-lg)", overflow: "hidden",
          boxShadow: hovered ? "var(--shadow-card-hover)" : "none",
          transform: hovered ? "translateY(-3px)" : "translateY(0)",
          transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          cursor: "pointer",
        }}>
        <div style={{
          background: "var(--bg-muted)", height: 200, position: "relative",
          padding: 24, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <img src={product.image} alt={product.name} style={{
            maxWidth: "100%", maxHeight: "100%", objectFit: "contain",
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }} />
          <div style={{
            position: "absolute", top: 12, left: 12,
            background: "var(--glass-bg)", backdropFilter: "blur(8px)",
            border: "1px solid var(--glass-border)", borderRadius: "var(--radius-pill)",
            padding: "4px 12px", fontSize: 10, fontWeight: 600,
            fontFamily: "var(--font-ui)", color: "var(--text-secondary)",
            textTransform: "uppercase", letterSpacing: "0.08em",
          }}>{product.category}</div>
          <div style={{ position: "absolute", top: 12, right: 12 }}>
            <ScoreRing score={product.score} size={40} strokeWidth={3} />
          </div>
          <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setWishlisted(!wishlisted); }}
            style={{
              position: "absolute", bottom: 12, right: 12,
              background: "var(--bg-surface)", border: "1px solid var(--border-subtle)",
              borderRadius: "50%", width: 34, height: 34,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", transition: "var(--ease-default)", boxShadow: "var(--shadow-sm)",
              opacity: hovered || wishlisted ? 1 : 0,
              transform: hovered || wishlisted ? "scale(1)" : "scale(0.8)",
            }}>
            <Heart size={16} fill={wishlisted ? "#DC4B4B" : "none"} stroke={wishlisted ? "#DC4B4B" : "var(--text-muted)"} strokeWidth={2} />
          </button>
          {product.tag && (
            <div style={{
              position: "absolute", bottom: 12, left: 12,
              background: product.tag === "Editor's Pick" ? "var(--accent-dark)" : "var(--accent-primary)",
              color: "white", borderRadius: "var(--radius-pill)",
              padding: "4px 12px", fontSize: 11, fontWeight: 600,
              fontFamily: "var(--font-ui)", display: "flex", alignItems: "center", gap: 4,
            }}>
              <Award size={12} /> {product.tag}
            </div>
          )}
        </div>
        <div style={{ padding: "14px 18px 18px" }}>
          <div style={{
            fontSize: 10, fontWeight: 600, fontFamily: "var(--font-ui)",
            color: "var(--text-muted)", textTransform: "uppercase",
            letterSpacing: "0.08em", marginBottom: 4,
          }}>{product.brand}</div>
          <div style={{
            fontSize: 15, fontWeight: 500, color: "var(--text-primary)",
            lineHeight: 1.4, marginBottom: 8, minHeight: 42,
          }}>{product.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
            <div style={{ display: "flex", gap: 1 }}>
              {[1,2,3,4,5].map((s) => (
                <Star key={s} size={12}
                  fill={s <= Math.round(product.rating) ? "#DAA520" : "none"}
                  stroke={s <= Math.round(product.rating) ? "#DAA520" : "var(--border-strong)"} strokeWidth={1.5} />
              ))}
            </div>
            <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}>
              {product.rating} ({product.reviews})
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 10 }}>
            <span style={{ fontSize: 20, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-primary)" }}>
              {formatPrice(product.price)}
            </span>
            <span style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "line-through" }}>
              {formatPrice(product.originalPrice)}
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--score-high)" }}>
              {discount}% off
            </span>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {product.platforms.map((p) => (
              <span key={p} style={{
                background: "var(--bg-input)", borderRadius: "var(--radius-pill)",
                padding: "4px 10px", fontSize: 11, fontWeight: 500,
                fontFamily: "var(--font-ui)", color: "var(--text-secondary)",
              }}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

function ProductGrid() {
  const [category, setCategory] = useState("all");
  const [ref, inView] = useInView();
  const filtered = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  return (
    <section ref={ref} style={{ background: "var(--bg-page)", paddingBottom: 80 }}>
      <CategoryPills active={category} onChange={setCategory} />
      <div className="section" style={{ paddingTop: 44 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
          <div>
            <h2 style={{ fontSize: 30, letterSpacing: "-0.02em", marginBottom: 6 }}>Featured Products</h2>
            <p style={{ fontSize: 14, color: "var(--text-muted)", margin: 0 }}>
              AI-analysed and scored for quality, value, and safety
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 13, fontFamily: "var(--font-ui)", color: "var(--text-muted)" }}>
              {filtered.length} products
            </span>
            <button className="btn-ghost" style={{ height: 36, padding: "0 14px", fontSize: 12 }}>
              <Filter size={14} /> Filters
            </button>
          </div>
        </div>
        <div className="grid-4" style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18,
        }}>
          {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        {filtered.length > 4 && (
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <button className="btn-ghost" style={{ padding: "12px 32px", fontSize: 14 }}>
              View All Products <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   CTA BANNER
   ═══════════════════════════════════════════════════════════════════════════════ */

function CTABanner() {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ padding: "80px 0", background: "var(--bg-page)" }}>
      <div className="section">
        <div style={{
          background: "linear-gradient(135deg, var(--accent-primary) 0%, #2A4526 50%, #1A3018 100%)",
          borderRadius: "var(--radius-xl)", padding: "56px 60px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 28,
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <div style={{ maxWidth: 500 }}>
            <h2 style={{ fontSize: 30, fontWeight: 600, color: "white", marginBottom: 12, letterSpacing: "-0.02em" }}>
              Ready to shop smarter?
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", margin: 0, lineHeight: 1.7 }}>
              Join 52,000+ Indian consumers who save money and make healthier choices with CartIQ's AI-powered analysis.
            </p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <Link href="/signup" className="btn-primary" style={{
              background: "white", color: "var(--accent-dark)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
              textDecoration: "none",
            }}>
              Create Free Account <ArrowRight size={16} />
            </Link>
            <Link href="/admin" style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              color: "rgba(255,255,255,0.8)", fontSize: 14,
              textDecoration: "none", padding: "0 16px",
            }}>
              Admin Dashboard <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════════════════════ */

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PlatformStrip />
        <HowItWorks />
        <FeaturesShowcase />
        <SocialProof />
        <ProductGrid />
        <Testimonials />
        <PricingSection />
        <FAQSection />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
