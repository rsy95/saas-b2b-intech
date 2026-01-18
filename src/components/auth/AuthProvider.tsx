"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { getAuthClient, getFirebaseConfigStatus, initFirebaseAnalytics } from "@/lib/firebase";
import { usePostHog } from "@/components/analytics/PostHogProvider";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  firebaseConfigured: boolean;
  signUpWithEmail: (args: {
    email: string;
    password: string;
    companyName?: string;
  }) => Promise<void>;
  signInWithEmail: (args: { email: string; password: string }) => Promise<void>;
  logOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { client } = usePostHog();
  const status = getFirebaseConfigStatus();
  const firebaseConfigured = status.ok;

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseConfigured) {
      setUser(null);
      setLoading(false);
      return;
    }

    void initFirebaseAnalytics();

    const auth = getAuthClient();
    const unsub = onAuthStateChanged(auth, (next) => {
      setUser(next);
      setLoading(false);
    });
    return () => unsub();
  }, [firebaseConfigured]);

  useEffect(() => {
    if (!client) return;
    if (!user) {
      client.reset();
      return;
    }
    client.identify(user.uid, { email: user.email ?? undefined });
  }, [client, user]);

  const value = useMemo<AuthContextValue>(() => {
    return {
      user,
      loading,
      firebaseConfigured,
      signUpWithEmail: async ({ email, password, companyName }) => {
        if (!firebaseConfigured) throw new Error("Firebase not configured.");
        const auth = getAuthClient();
        await createUserWithEmailAndPassword(auth, email, password);
        client?.capture("user_signed_up", { email, companyName });
      },
      signInWithEmail: async ({ email, password }) => {
        if (!firebaseConfigured) throw new Error("Firebase not configured.");
        const auth = getAuthClient();
        await signInWithEmailAndPassword(auth, email, password);
        client?.capture("user_logged_in", { email });
      },
      logOut: async () => {
        if (!firebaseConfigured) return;
        const auth = getAuthClient();
        await signOut(auth);
        client?.capture("user_logged_out");
      },
    };
  }, [client, firebaseConfigured, loading, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

