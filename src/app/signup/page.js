"use client";
import { useState } from "react";
import Link from "next/link";
import { Leaf, Mail, Lock, User, Eye, EyeOff, ArrowRight, Check } from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const passwordStrength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthLabels = ["", "Weak", "Good", "Strong"];
  const strengthColors = ["", "var(--score-low)", "var(--score-mid)", "var(--score-high)"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg-hero-gradient)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: -200, left: -150,
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,94,53,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="animate-scale-in" style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border-default)",
        borderRadius: "var(--radius-xl)",
        boxShadow: "var(--shadow-xl)",
        width: "100%",
        maxWidth: 440,
        padding: "44px 40px",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{
              width: 40, height: 40,
              background: "var(--accent-primary)",
              borderRadius: "var(--radius-sm)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Leaf size={22} color="white" strokeWidth={2.2} />
            </div>
            <span style={{
              fontFamily: "var(--font-body)", fontSize: 22, fontWeight: 600,
              color: "var(--text-primary)",
            }}>
              Cart<span style={{ color: "var(--accent-primary)" }}>IQ</span>
            </span>
          </Link>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 14 }}>
            Create your account to get personalized recommendations.
          </p>
        </div>

        {/* Google */}
        <button style={{
          width: "100%", height: 48,
          background: "var(--bg-surface)",
          border: "1px solid var(--border-medium)",
          borderRadius: "var(--radius-md)",
          cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500,
          color: "var(--text-body)", transition: "var(--ease-default)",
          marginBottom: 24,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Sign up with Google
        </button>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ flex: 1, height: 1, background: "var(--border-medium)" }} />
          <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}>or</span>
          <div style={{ flex: 1, height: 1, background: "var(--border-medium)" }} />
        </div>

        {/* Name */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6, display: "block" }}>Full Name</label>
          <div style={{
            display: "flex", alignItems: "center", height: 48,
            background: "var(--bg-input)", border: "1.5px solid var(--border-medium)",
            borderRadius: "var(--radius-md)", padding: "0 16px", gap: 10,
          }}>
            <User size={16} color="var(--text-muted)" />
            <input type="text" value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Ashish Sharma"
              style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-body)" }}
            />
          </div>
        </div>

        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6, display: "block" }}>Email</label>
          <div style={{
            display: "flex", alignItems: "center", height: 48,
            background: "var(--bg-input)", border: "1.5px solid var(--border-medium)",
            borderRadius: "var(--radius-md)", padding: "0 16px", gap: 10,
          }}>
            <Mail size={16} color="var(--text-muted)" />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="ashish@example.com"
              style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-body)" }}
            />
          </div>
        </div>

        {/* Password */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6, display: "block" }}>Password</label>
          <div style={{
            display: "flex", alignItems: "center", height: 48,
            background: "var(--bg-input)", border: "1.5px solid var(--border-medium)",
            borderRadius: "var(--radius-md)", padding: "0 16px", gap: 10,
          }}>
            <Lock size={16} color="var(--text-muted)" />
            <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters"
              style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-body)" }}
            />
            <button onClick={() => setShowPassword(!showPassword)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}>
              {showPassword ? <EyeOff size={16} color="var(--text-muted)" /> : <Eye size={16} color="var(--text-muted)" />}
            </button>
          </div>
          {/* Password strength */}
          {password.length > 0 && (
            <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ flex: 1, display: "flex", gap: 4 }}>
                {[1, 2, 3].map((i) => (
                  <div key={i} style={{
                    flex: 1, height: 3, borderRadius: 2,
                    background: i <= passwordStrength ? strengthColors[passwordStrength] : "var(--border-medium)",
                    transition: "var(--ease-default)",
                  }} />
                ))}
              </div>
              <span style={{ fontSize: 11, color: strengthColors[passwordStrength], fontWeight: 500, fontFamily: "var(--font-ui)" }}>
                {strengthLabels[passwordStrength]}
              </span>
            </div>
          )}
        </div>

        {/* Submit */}
        <button className="btn-primary" style={{
          width: "100%", height: 50, fontSize: 15,
          borderRadius: "var(--radius-md)",
        }}>
          Create Account <ArrowRight size={16} />
        </button>

        {/* Terms */}
        <p style={{
          textAlign: "center", marginTop: 20,
          fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6,
        }}>
          By creating an account, you agree to our{" "}
          <a href="#" style={{ color: "var(--accent-primary)", textDecoration: "none" }}>Terms of Service</a>
          {" "}and{" "}
          <a href="#" style={{ color: "var(--accent-primary)", textDecoration: "none" }}>Privacy Policy</a>.
        </p>

        <p style={{
          textAlign: "center", marginTop: 16,
          fontSize: 14, color: "var(--text-secondary)",
        }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: "var(--accent-primary)", fontWeight: 500, textDecoration: "none" }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
