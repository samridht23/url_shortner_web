import type { AnalyticsData, ShortLink } from "../types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

type LoginResponse = {
  token: string;
};

type CreateLinkPayload = {
  title: string;
  originalUrl: string;
  shortCode: string;
  expiresAt: string;
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.error ?? "Request failed");
  }

  return response.json() as Promise<T>;
}

function authHeader(token: string) {
  return {
    Authorization: `Bearer ${token}`,
  };
}

export async function login(email: string, password: string) {
  const data = await request<LoginResponse>("/api/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  return data.token;
}

export function getLinks(token: string) {
  return request<ShortLink[]>("/api/links", {
    headers: authHeader(token),
  });
}

export function createLink(token: string, payload: CreateLinkPayload) {
  return request<ShortLink>("/api/links", {
    method: "POST",
    headers: authHeader(token),
    body: JSON.stringify(payload),
  });
}

export function getAnalytics(token: string, linkId: number) {
  return request<AnalyticsData>(`/api/links/${linkId}/analytics`, {
    headers: authHeader(token),
  });
}
