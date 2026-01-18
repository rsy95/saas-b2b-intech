import { FirebaseApp, getApps, initializeApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";

type FirebaseEnvConfig = {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
  measurementId?: string;
};

// NOTE: These values are public identifiers (not secrets). For production, prefer env vars.
const FALLBACK_FIREBASE_CONFIG: Required<
  Pick<
    FirebaseEnvConfig,
    | "apiKey"
    | "authDomain"
    | "projectId"
    | "storageBucket"
    | "messagingSenderId"
    | "appId"
    | "measurementId"
  >
> = {
  apiKey: "AIzaSyDzZ-mVg2smJ-VWQzHS1OTIhp1VpjmwAOE",
  authDomain: "b2b-saas-auth.firebaseapp.com",
  projectId: "b2b-saas-auth",
  storageBucket: "b2b-saas-auth.firebasestorage.app",
  messagingSenderId: "674089024273",
  appId: "1:674089024273:web:aaf88d92ce4a8cf15faab0",
  measurementId: "G-DM82K40WH4",
};

function getFirebaseEnv(): FirebaseEnvConfig {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
  };
}

function hasRequiredFirebaseConfig(env: FirebaseEnvConfig) {
  return Boolean(
    env.apiKey &&
      env.authDomain &&
      env.projectId &&
      env.storageBucket &&
      env.messagingSenderId &&
      env.appId
  );
}

function getResolvedFirebaseConfig() {
  const env = getFirebaseEnv();
  if (hasRequiredFirebaseConfig(env)) return { config: env, source: "env" as const };
  return { config: FALLBACK_FIREBASE_CONFIG, source: "embedded" as const };
}

export function getFirebaseConfigStatus() {
  const env = getFirebaseEnv();
  const requiredKeys: (keyof FirebaseEnvConfig)[] = [
    "apiKey",
    "authDomain",
    "projectId",
    "storageBucket",
    "messagingSenderId",
    "appId",
  ];
  const missing = requiredKeys.filter((k) => !env[k]);
  const resolved = getResolvedFirebaseConfig();
  return { ok: true, missing, source: resolved.source };
}

export function getFirebaseApp(): FirebaseApp {
  if (getApps().length) return getApps()[0]!;

  const { config } = getResolvedFirebaseConfig();
  return initializeApp({
    apiKey: config.apiKey!,
    authDomain: config.authDomain!,
    projectId: config.projectId!,
    storageBucket: config.storageBucket!,
    messagingSenderId: config.messagingSenderId!,
    appId: config.appId!,
    measurementId: config.measurementId,
  });
}

export function getAuthClient(): Auth {
  return getAuth(getFirebaseApp());
}

export async function initFirebaseAnalytics() {
  if (typeof window === "undefined") return null;

  const { isSupported, getAnalytics } = await import("firebase/analytics");
  if (!(await isSupported())) return null;

  try {
    return getAnalytics(getFirebaseApp());
  } catch {
    return null;
  }
}
