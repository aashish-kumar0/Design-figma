"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Leaf, ArrowRight, ArrowLeft, Check,
  Heart, Dumbbell, Activity, ShieldCheck,
  Droplets, Sun, Zap, Camera, Gamepad2, Briefcase,
  Wheat, Nut, FlaskRound, Sparkles
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════════════════
   STEP DATA
   ═══════════════════════════════════════════════════════════════════════════════ */

const STEPS = [
  {
    title: "Health & Wellness Goals",
    subtitle: "Help us personalize nutrition recommendations for you",
    options: [
      { id: "weight_loss", label: "Weight Loss", icon: Activity, description: "Lower calorie, high protein options" },
      { id: "muscle_gain", label: "Muscle Building", icon: Dumbbell, description: "High protein, performance nutrition" },
      { id: "diabetic", label: "Diabetic Management", icon: ShieldCheck, description: "Low sugar, low GI options" },
      { id: "general", label: "General Health", icon: Heart, description: "Balanced nutrition & wellness" },
    ],
  },
  {
    title: "Personal Profile",
    subtitle: "Tell us about your skin type and primary tech use case",
    sections: [
      {
        label: "Skin Type",
        key: "skinType",
        options: [
          { id: "oily", label: "Oily", icon: Droplets },
          { id: "dry", label: "Dry", icon: Sun },
          { id: "combination", label: "Combination", icon: Activity },
          { id: "sensitive", label: "Sensitive", icon: ShieldCheck },
          { id: "normal", label: "Normal", icon: Sparkles },
        ],
      },
      {
        label: "Tech Use Case",
        key: "techUse",
        options: [
          { id: "gaming", label: "Gaming", icon: Gamepad2 },
          { id: "photography", label: "Photography", icon: Camera },
          { id: "work", label: "Work", icon: Briefcase },
          { id: "general", label: "General", icon: Zap },
        ],
      },
    ],
  },
  {
    title: "Budget & Dietary Restrictions",
    subtitle: "Set your preferences for smarter product filtering",
    sections: [
      {
        label: "Monthly Budget Range",
        key: "budget",
        options: [
          { id: "under200", label: "Under ₹200" },
          { id: "200-500", label: "₹200 – ₹500" },
          { id: "500-1000", label: "₹500 – ₹1,000" },
          { id: "no_limit", label: "No Limit" },
        ],
      },
      {
        label: "Dietary Restrictions",
        key: "dietary",
        multi: true,
        options: [
          { id: "vegan", label: "Vegan", icon: Leaf },
          { id: "gluten_free", label: "Gluten-Free", icon: Wheat },
          { id: "nut_allergy", label: "Nut Allergy", icon: Nut },
          { id: "no_parabens", label: "No Parabens", icon: FlaskRound },
          { id: "no_sulfates", label: "No Sulphates", icon: ShieldCheck },
        ],
      },
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════════════════════
   ONBOARDING PAGE
   ═══════════════════════════════════════════════════════════════════════════════ */

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState({
    healthGoals: [],
    skinType: null,
    techUse: null,
    budget: null,
    dietary: [],
  });

  function toggleSelection(key, id, multi = false) {
    setSelections((prev) => {
      if (multi) {
        const arr = prev[key] || [];
        return { ...prev, [key]: arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id] };
      }
      return { ...prev, [key]: prev[key] === id ? null : id };
    });
  }

  function isSelected(key, id) {
    const val = selections[key];
    return Array.isArray(val) ? val.includes(id) : val === id;
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--bg-hero-gradient)",
      padding: "40px 20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    }}>
      {/* Logo */}
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", marginBottom: 36 }}>
        <div style={{
          width: 36, height: 36,
          background: "var(--accent-primary)",
          borderRadius: "var(--radius-sm)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Leaf size={20} color="white" strokeWidth={2.2} />
        </div>
        <span style={{
          fontFamily: "var(--font-body)", fontSize: 20, fontWeight: 600,
          color: "var(--text-primary)",
        }}>
          Cart<span style={{ color: "var(--accent-primary)" }}>IQ</span>
        </span>
      </Link>

      {/* Step indicator */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 40 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 32, height: 32,
              borderRadius: "50%",
              background: i <= step ? "var(--accent-primary)" : "var(--bg-surface)",
              border: `2px solid ${i <= step ? "var(--accent-primary)" : "var(--border-medium)"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-ui)", fontSize: 13, fontWeight: 600,
              color: i <= step ? "white" : "var(--text-muted)",
              transition: "var(--ease-default)",
            }}>
              {i < step ? <Check size={16} strokeWidth={3} /> : i + 1}
            </div>
            {i < 2 && (
              <div style={{
                width: 48, height: 2,
                background: i < step ? "var(--accent-primary)" : "var(--border-medium)",
                borderRadius: 1,
                transition: "var(--ease-default)",
              }} />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="animate-fade-in-up" key={step} style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border-default)",
        borderRadius: "var(--radius-xl)",
        boxShadow: "var(--shadow-xl)",
        width: "100%",
        maxWidth: 560,
        padding: "40px 36px",
      }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h2 style={{ fontSize: 24, fontWeight: 500, marginBottom: 8 }}>
            {STEPS[step].title}
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-secondary)", margin: 0 }}>
            {STEPS[step].subtitle}
          </p>
        </div>

        {/* Step 1: Health Goals */}
        {step === 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {STEPS[0].options.map((opt) => {
              const selected = isSelected("healthGoals", opt.id);
              const Icon = opt.icon;
              return (
                <button
                  key={opt.id}
                  onClick={() => toggleSelection("healthGoals", opt.id, true)}
                  style={{
                    padding: 20,
                    background: selected ? "var(--accent-lighter)" : "var(--bg-surface)",
                    border: `2px solid ${selected ? "var(--accent-primary)" : "var(--border-medium)"}`,
                    borderRadius: "var(--radius-md)",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "var(--ease-default)",
                    position: "relative",
                  }}
                >
                  {selected && (
                    <div style={{
                      position: "absolute", top: 10, right: 10,
                      width: 20, height: 20,
                      background: "var(--accent-primary)", borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Check size={12} color="white" strokeWidth={3} />
                    </div>
                  )}
                  <Icon size={24} color={selected ? "var(--accent-primary)" : "var(--text-muted)"} strokeWidth={1.5} />
                  <div style={{
                    fontSize: 14, fontWeight: 500,
                    color: selected ? "var(--accent-primary)" : "var(--text-primary)",
                    marginTop: 10,
                  }}>{opt.label}</div>
                  <div style={{
                    fontSize: 12, color: "var(--text-muted)", marginTop: 4,
                  }}>{opt.description}</div>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 2 & 3: Sections */}
        {step > 0 && STEPS[step].sections && (
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            {STEPS[step].sections.map((section) => (
              <div key={section.key}>
                <div style={{
                  fontSize: 12, fontWeight: 600,
                  fontFamily: "var(--font-ui)",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  marginBottom: 12,
                }}>
                  {section.label}
                </div>
                <div style={{
                  display: "flex", flexWrap: "wrap", gap: 8,
                }}>
                  {section.options.map((opt) => {
                    const selected = isSelected(section.key, opt.id);
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => toggleSelection(section.key, opt.id, section.multi)}
                        style={{
                          display: "flex", alignItems: "center", gap: 8,
                          padding: "10px 18px",
                          background: selected ? "var(--accent-lighter)" : "var(--bg-surface)",
                          border: `1.5px solid ${selected ? "var(--accent-primary)" : "var(--border-medium)"}`,
                          borderRadius: "var(--radius-pill)",
                          cursor: "pointer",
                          fontSize: 13, fontWeight: selected ? 500 : 400,
                          fontFamily: "var(--font-body)",
                          color: selected ? "var(--accent-primary)" : "var(--text-secondary)",
                          transition: "var(--ease-default)",
                        }}
                      >
                        {Icon && <Icon size={15} strokeWidth={selected ? 2 : 1.5} />}
                        {opt.label}
                        {selected && <Check size={13} strokeWidth={2.5} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Navigation */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginTop: 36,
          paddingTop: 24,
          borderTop: "1px solid var(--border-subtle)",
        }}>
          {step > 0 ? (
            <button onClick={() => setStep(step - 1)} className="btn-ghost" style={{
              display: "flex", alignItems: "center", gap: 6,
            }}>
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <Link href="/" style={{
              fontSize: 13, color: "var(--text-muted)", textDecoration: "none",
            }}>
              Skip for now
            </Link>
          )}
          <button
            onClick={() => step < 2 ? setStep(step + 1) : null}
            className="btn-primary"
            style={{ padding: "12px 28px" }}
          >
            {step < 2 ? (
              <>Continue <ArrowRight size={16} /></>
            ) : (
              <>Complete Setup <Sparkles size={16} /></>
            )}
          </button>
        </div>
      </div>

      {/* Progress text */}
      <p style={{
        fontSize: 12, color: "var(--text-muted)", marginTop: 20,
        fontFamily: "var(--font-ui)",
      }}>
        Step {step + 1} of 3 — {step === 0 ? "Health Goals" : step === 1 ? "Personal Profile" : "Preferences"}
      </p>
    </div>
  );
}
