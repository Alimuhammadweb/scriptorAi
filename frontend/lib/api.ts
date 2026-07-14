import axios from "axios";

// Clerk's <ClerkProvider> exposes a `window.Clerk` global once loaded, which
// is the standard way to grab the current session token from plain (non-hook)
// code like an axios interceptor. See:
// https://clerk.com/docs/references/javascript/clerk#get-token
declare global {
  interface Window {
    Clerk?: {
      session?: { getToken: () => Promise<string | null> } | null;
    };
  }
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api",
  withCredentials: true,
});

api.interceptors.request.use(async (config) => {
  if (typeof window !== "undefined" && window.Clerk?.session) {
    const token = await window.Clerk.session.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
