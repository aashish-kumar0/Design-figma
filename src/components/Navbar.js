"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search, Heart, Bell, Clock, Leaf, ChevronDown, Menu, X,
  User, Settings, LogOut, BarChart3, Shield, Package, CreditCard,
  Sparkles, ShoppingBag, BookOpen, HelpCircle, ArrowRight
} from "lucide-react";

const NAV_LINKS = [
  { href: "/search", label: "Explore" },
  { href: "/compare", label: "Compare" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#features", label: "Features" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const profileRef = useRef(null);
  const pathname = usePathname();

  const isAdmin = pathname?.startsWith("/admin");
  if (isAdmin) return null;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 100, width: "100%",
      background: scrolled ? "var(--glass-bg)" : "var(--bg-surface)",
      backdropFilter: scrolled ? "var(--glass-blur)" : "none",
      WebkitBackdropFilter: scrolled ? "var(--glass-blur)" : "none",
      borderBottom: `1px solid ${scrolled ? "var(--border-default)" : "var(--border-subtle)"}`,
      transition: "all 0.3s ease",
    }}>
      <div className="section" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 60, gap: 16,
      }}>
        {/* Left: Logo */}
        <Link href="/" style={{
          display: "flex", alignItems: "center", gap: 8,
          textDecoration: "none", flexShrink: 0,
        }}>
          <div style={{
            width: 32, height: 32, background: "var(--accent-primary)",
            borderRadius: "var(--radius-xs)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Leaf size={17} color="white" strokeWidth={2.2} />
          </div>
          <span style={{
            fontFamily: "var(--font-body)", fontSize: 18, fontWeight: 600,
            color: "var(--text-primary)",
          }}>
            Cart<span style={{ color: "var(--accent-primary)" }}>IQ</span>
          </span>
        </Link>

        {/* Center: Search */}
        <div style={{
          flex: 1, maxWidth: 480, display: "flex", alignItems: "center",
          gap: 8, padding: "0 14px", height: 38,
          background: searchFocused ? "var(--bg-surface)" : "var(--bg-input)",
          border: `1.5px solid ${searchFocused ? "var(--accent-primary)" : "var(--border-medium)"}`,
          borderRadius: "var(--radius-pill)",
          transition: "all 0.2s ease",
          boxShadow: searchFocused ? "var(--shadow-sm)" : "none",
        }}>
          <Search size={15} color="var(--text-muted)" />
          <input
            placeholder="Search any product — oats, sunscreen, earphones..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{
              flex: 1, border: "none", outline: "none",
              background: "transparent",
              fontFamily: "var(--font-body)", fontSize: 13,
              color: "var(--text-body)",
            }}
          />
          <kbd className="hide-mobile" style={{
            padding: "2px 7px", borderRadius: 4,
            background: "var(--bg-muted)", border: "1px solid var(--border-medium)",
            fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-ui)",
          }}>⌘K</kbd>
        </div>

        {/* Right: Actions */}
        <div className="nav-actions" style={{
          display: "flex", alignItems: "center", gap: 6,
        }}>
          {/* Nav links */}
          <nav className="hide-tablet" style={{ display: "flex", gap: 2 }}>
            {NAV_LINKS.map(link => (
              <Link key={link.href} href={link.href} style={{
                padding: "6px 12px", borderRadius: "var(--radius-sm)",
                fontSize: 13, fontWeight: 400, color: "var(--text-secondary)",
                textDecoration: "none", transition: "var(--ease-default)",
                fontFamily: "var(--font-body)",
              }}>{link.label}</Link>
            ))}
          </nav>

          <div className="hide-mobile" style={{ width: 1, height: 20, background: "var(--border-medium)", margin: "0 4px" }} />

          <Link href="/wishlist" style={{
            width: 36, height: 36, borderRadius: "var(--radius-sm)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--text-secondary)", textDecoration: "none",
            transition: "var(--ease-default)", position: "relative",
          }}>
            <Heart size={18} strokeWidth={1.8} />
            <div style={{
              position: "absolute", top: 4, right: 4,
              width: 8, height: 8, borderRadius: "50%",
              background: "#DC4B4B", border: "2px solid var(--bg-surface)",
            }} />
          </Link>

          <Link href="/settings?tab=notifications" style={{
            width: 36, height: 36, borderRadius: "var(--radius-sm)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--text-secondary)", textDecoration: "none",
            position: "relative",
          }}>
            <Bell size={18} strokeWidth={1.8} />
            <div style={{
              position: "absolute", top: 2, right: 2,
              minWidth: 16, height: 16, borderRadius: 8,
              background: "#DC4B4B", border: "2px solid var(--bg-surface)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 9, fontWeight: 700, color: "white",
              fontFamily: "var(--font-ui)", padding: "0 3px",
            }}>3</div>
          </Link>

          {/* Profile dropdown */}
          <div ref={profileRef} style={{ position: "relative" }}>
            <button onClick={() => setProfileOpen(!profileOpen)} style={{
              width: 34, height: 34, borderRadius: "50%",
              background: "linear-gradient(135deg, var(--accent-primary), #5A8C52)",
              border: profileOpen ? "2px solid var(--accent-primary)" : "2px solid transparent",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, color: "white",
              fontFamily: "var(--font-ui)",
              transition: "var(--ease-default)",
            }}>AS</button>

            {profileOpen && (
              <div style={{
                position: "absolute", top: "calc(100% + 8px)", right: 0,
                width: 240, background: "var(--bg-surface)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-md)",
                boxShadow: "var(--shadow-xl)",
                padding: "6px 0",
                animation: "fadeIn 0.15s ease",
              }}>
                <div style={{
                  padding: "12px 16px", borderBottom: "1px solid var(--border-subtle)",
                }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Ashish Sharma</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>ashish@gmail.com</div>
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 4,
                    fontSize: 10, fontWeight: 700, fontFamily: "var(--font-ui)",
                    background: "var(--accent-light)", color: "var(--accent-primary)",
                    borderRadius: "var(--radius-pill)", padding: "2px 10px", marginTop: 6,
                    textTransform: "uppercase", letterSpacing: "0.06em",
                  }}>
                    <Sparkles size={10} /> Pro Plan
                  </div>
                </div>

                {[
                  { href: "/settings", icon: User, label: "My Profile" },
                  { href: "/wishlist", icon: Heart, label: "Wishlist" },
                  { href: "/search", icon: Clock, label: "Search History" },
                  { href: "/settings", icon: Settings, label: "Settings" },
                  { href: "/admin", icon: Shield, label: "Admin Dashboard" },
                ].map(item => (
                  <Link key={item.label} href={item.href} onClick={() => setProfileOpen(false)} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "9px 16px", textDecoration: "none",
                    fontSize: 13, color: "var(--text-body)",
                    transition: "var(--ease-default)",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg-input)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    <item.icon size={15} color="var(--text-muted)" strokeWidth={1.5} />
                    {item.label}
                  </Link>
                ))}

                <div style={{ borderTop: "1px solid var(--border-subtle)", marginTop: 4, paddingTop: 4 }}>
                  <button style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 10,
                    padding: "9px 16px", background: "none", border: "none",
                    fontSize: 13, color: "#DC4B4B", cursor: "pointer",
                    textAlign: "left", fontFamily: "var(--font-body)",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg-input)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    <LogOut size={15} strokeWidth={1.5} />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button className="hide-desktop" onClick={() => setMobileOpen(!mobileOpen)} style={{
            width: 36, height: 36, borderRadius: "var(--radius-sm)",
            background: "none", border: "none", cursor: "pointer",
            display: "none", alignItems: "center", justifyContent: "center",
          }}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
