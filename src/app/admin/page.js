"use client";
import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard, Users, Package, BarChart3, Bell, Settings,
  TrendingUp, TrendingDown, ShoppingBag, Eye, Star, ArrowUpRight,
  ArrowDownRight, ChevronRight, Search, Filter, MoreHorizontal,
  Leaf, LogOut, HelpCircle, Sparkles, Activity, AlertTriangle,
  Check, X, Clock, DollarSign, Zap, Globe, Heart
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

/* ═══════════════════════════════════════════════════════════════════════════════
   MOCK DATA — Admin Dashboard
   ═══════════════════════════════════════════════════════════════════════════════ */

const ANALYTICS_WEEKLY = [
  { day: "Mon", users: 2400, searches: 4200, conversions: 180 },
  { day: "Tue", users: 2800, searches: 4800, conversions: 210 },
  { day: "Wed", users: 3100, searches: 5100, conversions: 245 },
  { day: "Thu", users: 2900, searches: 4600, conversions: 200 },
  { day: "Fri", users: 3400, searches: 5800, conversions: 290 },
  { day: "Sat", users: 4200, searches: 7100, conversions: 350 },
  { day: "Sun", users: 3800, searches: 6500, conversions: 310 },
];

const CATEGORY_DATA = [
  { name: "Food & Grocery", value: 42, color: "#3B5E35" },
  { name: "Electronics", value: 28, color: "#B8860B" },
  { name: "Skincare", value: 20, color: "#5A8C52" },
  { name: "Health Supplements", value: 10, color: "#A0522D" },
];

const TOP_PRODUCTS = [
  { name: "Quaker Oats", searches: "12.4K", trend: "+18%", up: true, score: 8.9 },
  { name: "Minimalist SPF 50", searches: "9.8K", trend: "+32%", up: true, score: 9.1 },
  { name: "boAt Rockerz 450", searches: "8.2K", trend: "-5%", up: false, score: 7.8 },
  { name: "Mamaearth Face Wash", searches: "7.1K", trend: "+12%", up: true, score: 6.4 },
  { name: "Saffola Oats", searches: "6.9K", trend: "+8%", up: true, score: 7.2 },
];

const RECENT_USERS = [
  { name: "Ashish Sharma", email: "ashish@gmail.com", joined: "2 min ago", plan: "Pro", avatar: "AS" },
  { name: "Priya Patel", email: "priya@outlook.com", joined: "15 min ago", plan: "Free", avatar: "PP" },
  { name: "Rahul Kumar", email: "rahul.k@gmail.com", joined: "1 hr ago", plan: "Pro", avatar: "RK" },
  { name: "Sneha Reddy", email: "sneha.r@yahoo.com", joined: "2 hrs ago", plan: "Free", avatar: "SR" },
  { name: "Amit Joshi", email: "amit.j@gmail.com", joined: "3 hrs ago", plan: "Pro", avatar: "AJ" },
];

const ALERTS_DATA = [
  { type: "warning", message: "High API usage detected — 92% of daily quota used", time: "5 min ago" },
  { type: "success", message: "Price data sync completed for 3.2M products", time: "1 hr ago" },
  { type: "info", message: "New product category 'Pet Care' ready for review", time: "2 hrs ago" },
  { type: "error", message: "Flipkart scraper timeout — retrying in 5 min", time: "3 hrs ago" },
];

const REVENUE_DATA = [
  { month: "Jan", revenue: 12400, affiliate: 8200 },
  { month: "Feb", revenue: 15600, affiliate: 10100 },
  { month: "Mar", revenue: 18200, affiliate: 12400 },
  { month: "Apr", revenue: 21800, affiliate: 14800 },
  { month: "May", revenue: 24600, affiliate: 16200 },
  { month: "Jun", revenue: 28400, affiliate: 19100 },
];

/* ═══════════════════════════════════════════════════════════════════════════════
   SIDEBAR
   ═══════════════════════════════════════════════════════════════════════════════ */

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard", active: true },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: Users, label: "Users", id: "users" },
  { icon: Package, label: "Products", id: "products" },
  { icon: Bell, label: "Alerts", id: "alerts", badge: 3 },
  { icon: Sparkles, label: "AI Engine", id: "ai" },
  { icon: Globe, label: "Scrapers", id: "scrapers" },
  { icon: Settings, label: "Settings", id: "settings" },
];

function Sidebar({ activeTab, onTabChange }) {
  return (
    <aside style={{
      width: 260,
      height: "100vh",
      position: "fixed",
      left: 0,
      top: 0,
      background: "var(--bg-footer)",
      display: "flex",
      flexDirection: "column",
      padding: "0",
      zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{
        padding: "24px 24px 20px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{
            width: 34, height: 34, background: "var(--accent-primary)",
            borderRadius: "var(--radius-sm)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Leaf size={18} color="white" strokeWidth={2.2} />
          </div>
          <div>
            <span style={{
              fontFamily: "var(--font-body)", fontSize: 17, fontWeight: 600, color: "white",
            }}>
              Cart<span style={{ color: "#7CB572" }}>IQ</span>
            </span>
            <div style={{
              fontSize: 10, color: "var(--text-footer)", fontFamily: "var(--font-ui)",
              textTransform: "uppercase", letterSpacing: "0.1em", marginTop: -2,
            }}>
              Admin Console
            </div>
          </div>
        </Link>
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
        <div style={{
          fontSize: 10, color: "var(--text-footer)", fontFamily: "var(--font-ui)",
          textTransform: "uppercase", letterSpacing: "0.1em",
          padding: "8px 12px 10px", fontWeight: 600,
        }}>
          Main Menu
        </div>
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button key={item.id} onClick={() => onTabChange(item.id)} style={{
              width: "100%",
              display: "flex", alignItems: "center", gap: 12,
              padding: "11px 14px",
              marginBottom: 2,
              background: isActive ? "rgba(59, 94, 53, 0.25)" : "transparent",
              border: "none",
              borderRadius: "var(--radius-sm)",
              cursor: "pointer",
              transition: "var(--ease-default)",
              position: "relative",
            }}>
              {isActive && (
                <div style={{
                  position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)",
                  width: 3, height: 20, borderRadius: 4,
                  background: "var(--accent-primary)",
                }} />
              )}
              <item.icon size={18} color={isActive ? "#7CB572" : "var(--text-footer-link)"} strokeWidth={1.8} />
              <span style={{
                fontSize: 14, fontWeight: isActive ? 500 : 400,
                color: isActive ? "white" : "var(--text-footer-link)",
                fontFamily: "var(--font-body)",
              }}>
                {item.label}
              </span>
              {item.badge && (
                <span style={{
                  marginLeft: "auto",
                  background: "#DC4B4B", color: "white",
                  fontSize: 10, fontWeight: 700,
                  borderRadius: "50%",
                  width: 20, height: 20,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-ui)",
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{
        padding: "16px 14px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 12px",
          borderRadius: "var(--radius-sm)",
          background: "rgba(255,255,255,0.04)",
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: "linear-gradient(135deg, #3B5E35, #5A8C52)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 600, color: "white", fontFamily: "var(--font-ui)",
          }}>
            AK
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: "white" }}>Admin</div>
            <div style={{ fontSize: 11, color: "var(--text-footer)" }}>admin@cartiq.in</div>
          </div>
          <LogOut size={16} color="var(--text-footer)" style={{ cursor: "pointer" }} />
        </div>
      </div>
    </aside>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   STAT CARD
   ═══════════════════════════════════════════════════════════════════════════════ */

function StatCard({ icon: Icon, label, value, change, up, color = "var(--accent-primary)", delay = 0 }) {
  return (
    <div className="animate-fade-in-up" style={{
      background: "var(--bg-surface)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)",
      padding: "22px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 14,
      animationDelay: `${delay}s`,
      transition: "var(--ease-default)",
      cursor: "default",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = "var(--border-active)";
      e.currentTarget.style.boxShadow = "var(--shadow-md)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = "var(--border-default)";
      e.currentTarget.style.boxShadow = "none";
    }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{
          width: 42, height: 42, borderRadius: "var(--radius-md)",
          background: `${color}12`, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon size={20} color={color} strokeWidth={1.8} />
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 4,
          fontSize: 12, fontWeight: 600,
          fontFamily: "var(--font-ui)",
          color: up ? "var(--score-high)" : "var(--score-low)",
        }}>
          {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </div>
      </div>
      <div>
        <div style={{
          fontSize: 28, fontWeight: 700,
          fontFamily: "var(--font-ui)",
          color: "var(--text-primary)",
          letterSpacing: "-0.02em",
          lineHeight: 1,
        }}>{value}</div>
        <div style={{
          fontSize: 13, color: "var(--text-muted)", marginTop: 4,
        }}>{label}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   MAIN DASHBOARD CONTENT
   ═══════════════════════════════════════════════════════════════════════════════ */

function DashboardContent() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
        <StatCard icon={Users} label="Total Users" value="52,847" change="+12.3%" up={true} delay={0} />
        <StatCard icon={Search} label="Searches Today" value="24,102" change="+8.7%" up={true} color="var(--score-mid)" delay={0.05} />
        <StatCard icon={Package} label="Products Indexed" value="3.2M" change="+2.1%" up={true} color="#5A8C52" delay={0.1} />
        <StatCard icon={DollarSign} label="Revenue (MTD)" value="₹2.84L" change="+24.6%" up={true} color="var(--accent-primary)" delay={0.15} />
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }}>
        {/* Weekly Traffic */}
        <div style={{
          background: "var(--bg-surface)", border: "1px solid var(--border-default)",
          borderRadius: "var(--radius-lg)", padding: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 500 }}>Weekly Traffic</h3>
              <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0 }}>Users & searches this week</p>
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 10, height: 3, borderRadius: 2, background: "var(--accent-primary)" }} />
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Users</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 10, height: 3, borderRadius: 2, background: "var(--score-mid)" }} />
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Searches</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={ANALYTICS_WEEKLY}>
              <defs>
                <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="searchGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#B8860B" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#B8860B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#9A9690" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#9A9690" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-sm)", fontSize: 13, boxShadow: "var(--shadow-md)",
              }} />
              <Area type="monotone" dataKey="users" stroke="var(--accent-primary)" strokeWidth={2} fill="url(#usersGrad)" dot={{ r: 3 }} />
              <Area type="monotone" dataKey="searches" stroke="#B8860B" strokeWidth={2} fill="url(#searchGrad)" dot={{ r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div style={{
          background: "var(--bg-surface)", border: "1px solid var(--border-default)",
          borderRadius: "var(--radius-lg)", padding: 24,
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>Category Mix</h3>
          <p style={{ fontSize: 13, color: "var(--text-muted)", margin: "0 0 12px" }}>Search distribution by category</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3} strokeWidth={0}>
                {CATEGORY_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-sm)", fontSize: 12,
              }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
            {CATEGORY_DATA.map((d) => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: d.color }} />
                  <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{d.name}</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-body)" }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
        {/* Top Products */}
        <div style={{
          background: "var(--bg-surface)", border: "1px solid var(--border-default)",
          borderRadius: "var(--radius-lg)", padding: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <h3 style={{ fontSize: 16, fontWeight: 500 }}>Top Searched</h3>
            <button style={{ background: "none", border: "none", cursor: "pointer" }}>
              <MoreHorizontal size={18} color="var(--text-muted)" />
            </button>
          </div>
          {TOP_PRODUCTS.map((p, i) => (
            <div key={p.name} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "12px 0",
              borderTop: i > 0 ? "1px solid var(--border-subtle)" : "none",
            }}>
              <span style={{
                width: 22, height: 22,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700,
                fontFamily: "var(--font-ui)",
                color: i < 3 ? "var(--accent-primary)" : "var(--text-muted)",
                background: i < 3 ? "var(--accent-light)" : "var(--bg-input)",
                borderRadius: "var(--radius-xs)",
              }}>
                {i + 1}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>{p.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{p.searches} searches</div>
              </div>
              <span style={{
                fontSize: 11, fontWeight: 600, fontFamily: "var(--font-ui)",
                color: p.up ? "var(--score-high)" : "var(--score-low)",
              }}>
                {p.trend}
              </span>
            </div>
          ))}
        </div>

        {/* Recent Users */}
        <div style={{
          background: "var(--bg-surface)", border: "1px solid var(--border-default)",
          borderRadius: "var(--radius-lg)", padding: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <h3 style={{ fontSize: 16, fontWeight: 500 }}>Recent Users</h3>
            <Link href="#" style={{ fontSize: 12, color: "var(--accent-primary)", textDecoration: "none", fontWeight: 500 }}>
              View all
            </Link>
          </div>
          {RECENT_USERS.map((u, i) => (
            <div key={u.email} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "10px 0",
              borderTop: i > 0 ? "1px solid var(--border-subtle)" : "none",
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: "50%",
                background: `hsl(${i * 60 + 120}, 30%, 88%)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 600, fontFamily: "var(--font-ui)",
                color: `hsl(${i * 60 + 120}, 30%, 35%)`,
              }}>
                {u.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>{u.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{u.joined}</div>
              </div>
              <span style={{
                fontSize: 10, fontWeight: 600, fontFamily: "var(--font-ui)",
                padding: "3px 10px", borderRadius: "var(--radius-pill)",
                background: u.plan === "Pro" ? "var(--accent-light)" : "var(--bg-input)",
                color: u.plan === "Pro" ? "var(--accent-primary)" : "var(--text-muted)",
                textTransform: "uppercase", letterSpacing: "0.06em",
              }}>
                {u.plan}
              </span>
            </div>
          ))}
        </div>

        {/* System Alerts */}
        <div style={{
          background: "var(--bg-surface)", border: "1px solid var(--border-default)",
          borderRadius: "var(--radius-lg)", padding: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <h3 style={{ fontSize: 16, fontWeight: 500 }}>System Alerts</h3>
            <span style={{
              fontSize: 10, fontWeight: 600, fontFamily: "var(--font-ui)",
              padding: "3px 10px", borderRadius: "var(--radius-pill)",
              background: "#DC4B4B", color: "white",
            }}>
              {ALERTS_DATA.length} new
            </span>
          </div>
          {ALERTS_DATA.map((a, i) => {
            const colors = {
              warning: { bg: "var(--status-caution-bg)", icon: AlertTriangle, color: "var(--status-caution-text)" },
              success: { bg: "var(--status-safe-bg)", icon: Check, color: "var(--status-safe-text)" },
              info: { bg: "var(--accent-light)", icon: Bell, color: "var(--accent-primary)" },
              error: { bg: "var(--status-avoid-bg)", icon: X, color: "var(--status-avoid-text)" },
            };
            const c = colors[a.type];
            const AlertIcon = c.icon;
            return (
              <div key={i} style={{
                display: "flex", gap: 10, padding: "10px 0",
                borderTop: i > 0 ? "1px solid var(--border-subtle)" : "none",
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "var(--radius-xs)",
                  background: c.bg, display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <AlertIcon size={14} color={c.color} />
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-body)", lineHeight: 1.5 }}>{a.message}</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 3 }}>{a.time}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Revenue Chart */}
      <div style={{
        background: "var(--bg-surface)", border: "1px solid var(--border-default)",
        borderRadius: "var(--radius-lg)", padding: 24,
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 500 }}>Revenue & Affiliate Earnings</h3>
            <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0 }}>Monthly breakdown (2026)</p>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: "var(--accent-primary)" }} />
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Total Revenue</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: "var(--score-mid)" }} />
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Affiliate</span>
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={REVENUE_DATA} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9A9690" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#9A9690" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} />
            <Tooltip contentStyle={{
              background: "var(--bg-surface)", border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-sm)", fontSize: 13,
            }} formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, ""]} />
            <Bar dataKey="revenue" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="affiliate" fill="var(--score-mid)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   ADMIN PAGE
   ═══════════════════════════════════════════════════════════════════════════════ */

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-page)" }}>
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main style={{ marginLeft: 260, flex: 1, padding: "24px 32px" }}>
        {/* Top bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginBottom: 28,
        }}>
          <div>
            <h1 style={{
              fontFamily: "var(--font-body)", fontSize: 24, fontWeight: 600,
              letterSpacing: "-0.015em",
            }}>
              Dashboard
            </h1>
            <p style={{ fontSize: 14, color: "var(--text-muted)", margin: 0 }}>
              Welcome back, Admin. Here's what's happening today.
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "8px 16px",
              background: "var(--bg-surface)",
              border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-pill)",
            }}>
              <Search size={15} color="var(--text-muted)" />
              <input placeholder="Search..." style={{
                border: "none", outline: "none", background: "transparent",
                fontFamily: "var(--font-body)", fontSize: 13, color: "var(--text-body)",
                width: 160,
              }} />
            </div>
            <button style={{
              width: 38, height: 38,
              background: "var(--bg-surface)", border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-sm)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", position: "relative",
            }}>
              <Bell size={18} color="var(--text-secondary)" />
              <div style={{
                position: "absolute", top: 6, right: 6,
                width: 8, height: 8, borderRadius: "50%",
                background: "#DC4B4B", border: "2px solid var(--bg-surface)",
              }} />
            </button>
          </div>
        </div>

        {activeTab === "dashboard" && <DashboardContent />}
        {activeTab !== "dashboard" && (
          <div style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-lg)",
            padding: 60,
            textAlign: "center",
          }}>
            <div style={{
              width: 64, height: 64,
              background: "var(--accent-light)",
              borderRadius: "var(--radius-lg)",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 20px",
            }}>
              <Settings size={28} color="var(--accent-primary)" strokeWidth={1.5} />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>
              {NAV_ITEMS.find(n => n.id === activeTab)?.label || "Section"}
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-muted)", maxWidth: 400, margin: "0 auto" }}>
              This section is part of the CartIQ admin console. Full implementation includes real-time data,
              user management, and system configuration.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
