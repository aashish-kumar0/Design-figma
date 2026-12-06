// src/components/providers/AppProviders.js
// ═══════════════════════════════════════════════════════════════════════════════
// Wraps the entire app with React Query + auth session check.
// Added to the root layout so every page has access.
// ═══════════════════════════════════════════════════════════════════════════════

"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "@/stores/useAuthStore";
import { getCurrentUser } from "@/lib/api/auth";

// Create a single QueryClient instance for the app
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // Data is "fresh" for 5 minutes
      retry: 1, // Retry failed requests once
    },
  },
});

function AuthBootstrap({ children }) {
  const setUser = useAuthStore((s) => s.setUser);
  const setLoaded = useAuthStore((s) => s.setLoaded);

  useEffect(() => {
    // On app start, check if there's a saved token and validate it
    const token = localStorage.getItem("cartiq_token");
    if (token) {
      getCurrentUser()
        .then((user) => setUser(user))
        .catch(() => {
          // Token is invalid or expired — clear it
          localStorage.removeItem("cartiq_token");
          setLoaded();
        });
    } else {
      setLoaded();
    }
  }, [setUser, setLoaded]);

  return children;
}

export default function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthBootstrap>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              fontFamily: "var(--font-body)",
              fontSize: 14,
              borderRadius: "var(--radius-sm)",
              boxShadow: "var(--shadow-md)",
            },
            success: {
              iconTheme: {
                primary: "var(--accent-primary)",
                secondary: "white",
              },
            },
          }}
        />
      </AuthBootstrap>
    </QueryClientProvider>
  );
}
