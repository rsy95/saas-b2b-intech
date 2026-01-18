"use client";

import React, { createContext, useContext, useEffect, useMemo } from "react";
import posthog, { type PostHog } from "posthog-js";

type PostHogContextValue = {
  client: PostHog | null;
};

const PostHogContext = createContext<PostHogContextValue>({ client: null });

const FALLBACK_POSTHOG_KEY =
  "phc_22FmlMRAO9yd4VPGJazXdRjCmcIYy80sYnZr9XqY3N5";
const FALLBACK_POSTHOG_HOST = "https://us.i.posthog.com";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY || FALLBACK_POSTHOG_KEY;
  const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST || FALLBACK_POSTHOG_HOST;
  const enabled = Boolean(posthogKey);

  useEffect(() => {
    if (!enabled) return;

    posthog.init(posthogKey, {
      api_host: posthogHost,
      autocapture: true,
      capture_pageview: true,
      person_profiles: "identified_only",
    });
  }, [enabled, posthogHost, posthogKey]);

  const value = useMemo<PostHogContextValue>(() => {
    return { client: enabled ? posthog : null };
  }, [enabled]);

  return <PostHogContext.Provider value={value}>{children}</PostHogContext.Provider>;
}

export function usePostHog() {
  return useContext(PostHogContext);
}

