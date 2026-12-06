"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  User, Settings, Bell, Shield, Palette, CreditCard,
  ChevronRight, Check, Camera, Mail, Phone, MapPin,
  Globe, Moon, Sun, Leaf, Edit3, Save, Eye, EyeOff,
  Trash2, Download, LogOut, Key, Smartphone, Activity,
  Heart, Package, Clock, BarChart3
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════════
   SETTINGS SECTIONS
   ═══════════════════════════════════════════════════════════════════════════════ */

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "health", label: "Health Profile", icon: Activity },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy & Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "billing", label: "Billing", icon: CreditCard },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [theme, setTheme] = useState("light");
  const [showPassword, setShowPassword] = useState(false);
  const [notifications, setNotifications] = useState({
    priceAlerts: true, weeklyDigest: true, newFeatures: false,
    emailMarketing: false, pushNotifications: true, compareReady: true,
  });
  const [profile, setProfile] = useState({
    name: "Ashish Sharma", email: "ashish.sharma@gmail.com",
    phone: "+91 98765 43210", location: "Delhi, India",
  });
  const [healthProfile, setHealthProfile] = useState({
    goals: ["Weight Loss", "General Health"],
    dietary: ["Vegan", "No Parabens"],
    skinType: "Combination",
    budget: "₹200 – ₹500",
  });

  return (
    <>
      <Navbar />
      <main style={{ background: "var(--bg-page)", minHeight: "100vh" }}>
        <div style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border-default)", padding: "28px 0" }}>
          <div className="section">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <Link href="/" style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
              <span style={{ color: "var(--text-muted)", fontSize: 11 }}>›</span>
              <span style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>Settings</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-body)", fontSize: 26, fontWeight: 600, letterSpacing: "-0.015em" }}>
              Account Settings
            </h1>
          </div>
        </div>

        <div className="section" style={{ display: "flex", gap: 32, paddingTop: 28, paddingBottom: 80 }}>
          {/* Sidebar nav */}
          <nav style={{ width: 220, flexShrink: 0 }}>
            <div style={{
              background: "var(--bg-surface)", border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-lg)", overflow: "hidden",
            }}>
              {/* User card */}
              <div style={{ padding: "20px 18px", borderBottom: "1px solid var(--border-subtle)", textAlign: "center" }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%", margin: "0 auto 10px",
                  background: "linear-gradient(135deg, var(--accent-primary), #5A8C52)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, fontWeight: 600, color: "white", fontFamily: "var(--font-ui)",
                  position: "relative",
                }}>
                  AS
                  <div style={{
                    position: "absolute", bottom: 0, right: 0,
                    width: 22, height: 22, borderRadius: "50%",
                    background: "var(--bg-surface)", border: "2px solid var(--bg-surface)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer",
                  }}>
                    <Camera size={11} color="var(--text-muted)" />
                  </div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Ashish Sharma</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Pro Plan</div>
              </div>

              {/* Nav links */}
              {TABS.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10,
                  padding: "12px 18px", background: activeTab === tab.id ? "var(--accent-lighter)" : "transparent",
                  border: "none", borderLeft: activeTab === tab.id ? "3px solid var(--accent-primary)" : "3px solid transparent",
                  cursor: "pointer", textAlign: "left",
                  fontSize: 13, fontWeight: activeTab === tab.id ? 500 : 400,
                  color: activeTab === tab.id ? "var(--accent-primary)" : "var(--text-secondary)",
                  fontFamily: "var(--font-body)",
                  transition: "var(--ease-default)",
                }}>
                  <tab.icon size={16} strokeWidth={activeTab === tab.id ? 2 : 1.5} />
                  {tab.label}
                </button>
              ))}

              <div style={{ padding: 12 }}>
                <button style={{
                  width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  padding: "10px", borderRadius: "var(--radius-sm)",
                  background: "none", border: "1px solid #DC4B4B40", color: "#DC4B4B",
                  fontSize: 13, cursor: "pointer", fontFamily: "var(--font-body)",
                }}>
                  <LogOut size={14} /> Sign Out
                </button>
              </div>
            </div>

            {/* Quick stats */}
            <div style={{
              background: "var(--bg-surface)", border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-lg)", padding: 18, marginTop: 14,
            }}>
              <div style={{ fontSize: 11, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>
                Your Activity
              </div>
              {[
                { icon: BarChart3, label: "Analyses", value: "247" },
                { icon: Heart, label: "Wishlisted", value: "18" },
                { icon: Package, label: "Compared", value: "32" },
                { icon: Clock, label: "Saved (hours)", value: "14.5" },
              ].map(stat => (
                <div key={stat.label} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "7px 0",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--text-secondary)" }}>
                    <stat.icon size={13} color="var(--text-muted)" /> {stat.label}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-primary)" }}>{stat.value}</span>
                </div>
              ))}
            </div>
          </nav>

          {/* Main content */}
          <div style={{ flex: 1 }}>
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div style={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)", padding: 32,
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
                  <h2 style={{ fontSize: 18, fontWeight: 500 }}>Personal Information</h2>
                  <button className="btn-primary" style={{ fontSize: 13, height: 38, padding: "0 20px" }}>
                    <Save size={14} /> Save Changes
                  </button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  {[
                    { icon: User, label: "Full Name", key: "name", placeholder: "Your name" },
                    { icon: Mail, label: "Email Address", key: "email", placeholder: "you@email.com" },
                    { icon: Phone, label: "Phone Number", key: "phone", placeholder: "+91..." },
                    { icon: MapPin, label: "Location", key: "location", placeholder: "City, Country" },
                  ].map(field => (
                    <div key={field.key}>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6, fontFamily: "var(--font-ui)" }}>{field.label}</label>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 10,
                        padding: "0 14px", height: 44,
                        background: "var(--bg-input)", border: "1px solid var(--border-medium)",
                        borderRadius: "var(--radius-sm)",
                      }}>
                        <field.icon size={16} color="var(--text-muted)" />
                        <input value={profile[field.key]} onChange={e => setProfile(prev => ({ ...prev, [field.key]: e.target.value }))}
                          placeholder={field.placeholder} style={{
                            flex: 1, border: "none", outline: "none", background: "transparent",
                            fontSize: 14, color: "var(--text-body)", fontFamily: "var(--font-body)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: "1px solid var(--border-subtle)", marginTop: 28, paddingTop: 24 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 14 }}>Change Password</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                    {["Current Password", "New Password", "Confirm Password"].map(label => (
                      <div key={label}>
                        <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6, fontFamily: "var(--font-ui)" }}>{label}</label>
                        <div style={{
                          display: "flex", alignItems: "center", gap: 10, padding: "0 14px", height: 44,
                          background: "var(--bg-input)", border: "1px solid var(--border-medium)", borderRadius: "var(--radius-sm)",
                        }}>
                          <Key size={16} color="var(--text-muted)" />
                          <input type={showPassword ? "text" : "password"} placeholder="••••••••" style={{
                            flex: 1, border: "none", outline: "none", background: "transparent",
                            fontSize: 14, color: "var(--text-body)", fontFamily: "var(--font-body)",
                          }} />
                          <button onClick={() => setShowPassword(!showPassword)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                            {showPassword ? <EyeOff size={15} color="var(--text-muted)" /> : <Eye size={15} color="var(--text-muted)" />}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ borderTop: "1px solid var(--border-subtle)", marginTop: 28, paddingTop: 24 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 6, color: "#DC4B4B" }}>Danger Zone</h3>
                  <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 14 }}>Permanently delete your account and all associated data.</p>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button style={{
                      display: "flex", alignItems: "center", gap: 6, padding: "8px 18px",
                      background: "none", border: "1px solid var(--border-medium)", borderRadius: "var(--radius-sm)",
                      fontSize: 13, color: "var(--text-secondary)", cursor: "pointer", fontFamily: "var(--font-body)",
                    }}>
                      <Download size={14} /> Export My Data
                    </button>
                    <button style={{
                      display: "flex", alignItems: "center", gap: 6, padding: "8px 18px",
                      background: "none", border: "1px solid #DC4B4B40", borderRadius: "var(--radius-sm)",
                      fontSize: 13, color: "#DC4B4B", cursor: "pointer", fontFamily: "var(--font-body)",
                    }}>
                      <Trash2 size={14} /> Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Health Profile Tab */}
            {activeTab === "health" && (
              <div style={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)", padding: 32,
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
                  <div>
                    <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Health & Preference Profile</h2>
                    <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0 }}>These preferences personalize your AI verdicts and product recommendations.</p>
                  </div>
                  <Link href="/onboarding" style={{ fontSize: 13, color: "var(--accent-primary)", textDecoration: "none", fontWeight: 500, display: "flex", alignItems: "center", gap: 4 }}>
                    <Edit3 size={13} /> Edit in wizard
                  </Link>
                </div>

                {[
                  { label: "Health Goals", values: healthProfile.goals },
                  { label: "Dietary Restrictions", values: healthProfile.dietary },
                  { label: "Skin Type", values: [healthProfile.skinType] },
                  { label: "Monthly Budget", values: [healthProfile.budget] },
                ].map(section => (
                  <div key={section.label} style={{
                    padding: "18px 0", borderTop: "1px solid var(--border-subtle)",
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>{section.label}</div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {section.values.map(val => (
                        <span key={val} style={{
                          display: "inline-flex", alignItems: "center", gap: 4,
                          padding: "6px 14px", borderRadius: "var(--radius-pill)",
                          background: "var(--accent-light)", border: "1px solid var(--accent-border)",
                          fontSize: 13, fontWeight: 500, color: "var(--accent-primary)",
                        }}>
                          <Check size={13} strokeWidth={2.5} /> {val}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div style={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)", padding: 32,
              }}>
                <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 28 }}>Notification Preferences</h2>
                {[
                  { key: "priceAlerts", label: "Price Drop Alerts", desc: "Get notified when a wishlisted product drops to your target price." },
                  { key: "weeklyDigest", label: "Weekly Digest", desc: "A summary of price changes, new analyses, and AI recommendations." },
                  { key: "compareReady", label: "Comparison Reports", desc: "Notified when a comparison report you requested is ready." },
                  { key: "pushNotifications", label: "Push Notifications", desc: "Receive browser push notifications for urgent price drops." },
                  { key: "newFeatures", label: "New Features", desc: "Be the first to know about new CartIQ features and updates." },
                  { key: "emailMarketing", label: "Marketing Emails", desc: "Occasional promotional content and partner offers." },
                ].map((pref, i) => (
                  <div key={pref.key} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "16px 0",
                    borderTop: i > 0 ? "1px solid var(--border-subtle)" : "none",
                  }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)", marginBottom: 3 }}>{pref.label}</div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{pref.desc}</div>
                    </div>
                    <button onClick={() => setNotifications(prev => ({ ...prev, [pref.key]: !prev[pref.key] }))}
                      style={{
                        width: 44, height: 24, borderRadius: 12,
                        background: notifications[pref.key] ? "var(--accent-primary)" : "var(--border-strong)",
                        border: "none", cursor: "pointer",
                        position: "relative", transition: "background 0.2s ease",
                        flexShrink: 0,
                      }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: "50%",
                        background: "white", boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
                        position: "absolute", top: 2,
                        left: notifications[pref.key] ? 22 : 2,
                        transition: "left 0.2s ease",
                      }} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === "privacy" && (
              <div style={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)", padding: 32,
              }}>
                <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 28 }}>Privacy & Security</h2>
                <div style={{
                  background: "var(--accent-lighter)", border: "1px solid var(--accent-border)",
                  borderRadius: "var(--radius-md)", padding: "14px 18px", marginBottom: 24,
                  display: "flex", alignItems: "flex-start", gap: 12,
                }}>
                  <Shield size={20} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--accent-dark)", marginBottom: 3 }}>Your data is encrypted</div>
                    <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                      All personal data is encrypted at rest using AES-256. Health profiles and browsing history are never shared with third parties.
                    </div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[
                    { label: "Two-Factor Authentication", status: "Enabled", action: "Manage", color: "var(--score-high)" },
                    { label: "Login History", status: "3 sessions active", action: "View", color: "var(--score-mid)" },
                    { label: "Connected Apps", status: "None", action: "Connect", color: "var(--text-muted)" },
                    { label: "Data Retention", status: "12 months", action: "Change", color: "var(--text-muted)" },
                  ].map(item => (
                    <div key={item.label} style={{
                      padding: "16px 18px", borderRadius: "var(--radius-sm)",
                      border: "1px solid var(--border-default)",
                    }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)", marginBottom: 6 }}>{item.label}</div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 12, color: item.color, fontWeight: 600, fontFamily: "var(--font-ui)" }}>{item.status}</span>
                        <button style={{ fontSize: 12, color: "var(--accent-primary)", background: "none", border: "none", cursor: "pointer", fontWeight: 500, fontFamily: "var(--font-body)" }}>{item.action}</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === "appearance" && (
              <div style={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)", padding: 32,
              }}>
                <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 28 }}>Appearance</h2>
                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Theme</div>
                  <div style={{ display: "flex", gap: 12 }}>
                    {[
                      { id: "light", icon: Sun, label: "Light" },
                      { id: "dark", icon: Moon, label: "Dark" },
                      { id: "system", icon: Smartphone, label: "System" },
                    ].map(opt => (
                      <button key={opt.id} onClick={() => setTheme(opt.id)} style={{
                        display: "flex", alignItems: "center", gap: 8,
                        padding: "12px 22px",
                        background: theme === opt.id ? "var(--accent-lighter)" : "var(--bg-input)",
                        border: `1.5px solid ${theme === opt.id ? "var(--accent-primary)" : "var(--border-medium)"}`,
                        borderRadius: "var(--radius-md)", cursor: "pointer",
                        fontSize: 14, fontWeight: theme === opt.id ? 500 : 400,
                        color: theme === opt.id ? "var(--accent-primary)" : "var(--text-secondary)",
                        fontFamily: "var(--font-body)",
                        transition: "var(--ease-default)",
                      }}>
                        <opt.icon size={16} />
                        {opt.label}
                        {theme === opt.id && <Check size={14} strokeWidth={2.5} />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Billing Tab */}
            {activeTab === "billing" && (
              <div style={{
                background: "var(--bg-surface)", border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)", padding: 32,
              }}>
                <h2 style={{ fontSize: 18, fontWeight: 500, marginBottom: 28 }}>Billing & Subscription</h2>
                <div style={{
                  background: "linear-gradient(135deg, var(--accent-primary), #2A4526)",
                  borderRadius: "var(--radius-lg)", padding: "24px 28px",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  marginBottom: 24, color: "white",
                }}>
                  <div>
                    <div style={{ fontSize: 12, fontFamily: "var(--font-ui)", textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.7, marginBottom: 4 }}>Current Plan</div>
                    <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "var(--font-ui)" }}>Pro Plan</div>
                    <div style={{ fontSize: 13, opacity: 0.7, marginTop: 3 }}>₹149/month · Renews Jul 10, 2026</div>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button style={{
                      padding: "8px 20px", borderRadius: "var(--radius-sm)",
                      background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)",
                      color: "white", fontSize: 13, cursor: "pointer", fontFamily: "var(--font-body)",
                    }}>Change Plan</button>
                    <button style={{
                      padding: "8px 20px", borderRadius: "var(--radius-sm)",
                      background: "white", color: "var(--accent-dark)", border: "none",
                      fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-body)",
                    }}>Upgrade to Business</button>
                  </div>
                </div>

                <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 14 }}>Payment History</h3>
                <div style={{ border: "1px solid var(--border-default)", borderRadius: "var(--radius-sm)", overflow: "hidden" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", padding: "10px 16px", background: "var(--bg-input)", fontSize: 11, fontWeight: 600, fontFamily: "var(--font-ui)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    <span>Description</span><span>Date</span><span>Amount</span><span>Status</span>
                  </div>
                  {[
                    { desc: "Pro Plan – June 2026", date: "Jun 10", amount: "₹149", status: "Paid" },
                    { desc: "Pro Plan – May 2026", date: "May 10", amount: "₹149", status: "Paid" },
                    { desc: "Pro Plan – April 2026", date: "Apr 10", amount: "₹149", status: "Paid" },
                  ].map((row, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", padding: "12px 16px", borderTop: "1px solid var(--border-subtle)", fontSize: 13 }}>
                      <span style={{ color: "var(--text-body)" }}>{row.desc}</span>
                      <span style={{ color: "var(--text-muted)" }}>{row.date}</span>
                      <span style={{ fontWeight: 600, fontFamily: "var(--font-ui)" }}>{row.amount}</span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--score-high)", fontWeight: 600 }}>
                        <Check size={12} /> {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
