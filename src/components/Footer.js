"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, ArrowRight, MessageCircle, Globe, Camera, Mail } from "lucide-react";

const FOOTER_LINKS = {
  Product: [
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Price Alerts", href: "/wishlist" },
    { label: "AI Verdicts", href: "/search" },
    { label: "Browser Extension", href: "#" },
  ],
  Categories: [
    { label: "Food & Grocery", href: "/search?cat=food" },
    { label: "Electronics", href: "/search?cat=electronics" },
    { label: "Skincare & Beauty", href: "/search?cat=skincare" },
    { label: "Health Supplements", href: "/search?cat=health" },
  ],
  Company: [
    { label: "About CartIQ", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Use", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Affiliate Disclosure", href: "#" },
  ],
};

const SOCIALS = [
  { icon: MessageCircle, href: "#", label: "Twitter" },
  { icon: Camera, href: "#", label: "Instagram" },
  { icon: Globe, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "#", label: "Email" },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer style={{ background: "var(--bg-footer)", color: "var(--text-footer)" }}>
      {/* Newsletter */}
      <div style={{
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "44px 0",
      }}>
        <div className="section" style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 24,
        }}>
          <div style={{ maxWidth: 440 }}>
            <h3 style={{ fontSize: 20, fontWeight: 500, color: "var(--text-on-dark)", marginBottom: 6 }}>
              Get smarter about your purchases
            </h3>
            <p style={{ fontSize: 14, color: "var(--text-footer)", margin: 0, lineHeight: 1.7 }}>
              Weekly insights on pricing trends, hidden ingredients, and money-saving alternatives.
            </p>
          </div>
          <div style={{ display: "flex", gap: 0 }}>
            <input placeholder="you@email.com" style={{
              padding: "0 18px", height: 44, width: 260,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "var(--radius-pill) 0 0 var(--radius-pill)",
              color: "var(--text-on-dark)", fontSize: 14,
              fontFamily: "var(--font-body)",
              outline: "none",
            }} />
            <button style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "0 22px", height: 44,
              background: "var(--accent-primary)",
              color: "white", border: "none",
              borderRadius: "0 var(--radius-pill) var(--radius-pill) 0",
              fontSize: 14, fontWeight: 500, cursor: "pointer",
              fontFamily: "var(--font-body)",
            }}>
              Subscribe <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Links */}
      <div style={{ padding: "48px 0 36px" }}>
        <div className="section grid-footer" style={{
          display: "grid", gridTemplateColumns: "1.5fr repeat(4, 1fr)", gap: 40,
        }}>
          {/* Brand */}
          <div>
            <Link href="/" style={{
              display: "flex", alignItems: "center", gap: 8,
              textDecoration: "none", marginBottom: 16,
            }}>
              <div style={{
                width: 30, height: 30, background: "var(--accent-primary)",
                borderRadius: "var(--radius-xs)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Leaf size={15} color="white" strokeWidth={2.2} />
              </div>
              <span style={{
                fontFamily: "var(--font-body)", fontSize: 17, fontWeight: 600,
                color: "var(--text-on-dark)",
              }}>
                Cart<span style={{ color: "#7CB572" }}>IQ</span>
              </span>
            </Link>
            <p style={{
              fontSize: 13, color: "var(--text-footer)", lineHeight: 1.8,
              marginBottom: 20, maxWidth: 240,
            }}>
              AI-powered product intelligence for Indian consumers. Compare prices, analyse ingredients, and make smarter purchases.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {SOCIALS.map(social => (
                <a key={social.label} href={social.href} aria-label={social.label} style={{
                  width: 34, height: 34, borderRadius: "var(--radius-sm)",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s ease", textDecoration: "none",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
                >
                  <social.icon size={15} color="var(--text-footer-link)" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <div style={{
                fontSize: 11, fontWeight: 700, fontFamily: "var(--font-ui)",
                color: "var(--text-footer)", textTransform: "uppercase",
                letterSpacing: "0.1em", marginBottom: 16,
              }}>{title}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map(link => (
                  <Link key={link.label} href={link.href} style={{
                    fontSize: 13, color: "var(--text-footer-link)",
                    textDecoration: "none", transition: "color 0.2s ease",
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--text-on-dark)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--text-footer-link)"}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "18px 0" }}>
        <div className="section" style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 12,
        }}>
          <span style={{ fontSize: 12, color: "var(--text-footer)" }}>
            © 2026 CartIQ. AI-Powered Product Intelligence for Indian Consumers.
          </span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy", "Terms", "MIT License"].map(link => (
              <Link key={link} href="#" style={{
                fontSize: 12, color: "var(--text-footer)",
                textDecoration: "none",
              }}>{link}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
