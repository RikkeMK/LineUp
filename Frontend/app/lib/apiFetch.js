/**
 * Authenticated API Fetch Helper
 *
 */

import { supabase } from "./supabase.js";
import { redirect } from "react-router";

/**
 * apiFetch - Fetch wrapper with automatic authentication and session handling
 *
 * @param {string} path - The API path (e.g., '/api/threads' or '/api/threads/123')
 * @param {RequestInit} options - Standard fetch options (method, headers, body, etc.)
 * @returns {Promise<Response>} - The fetch Response object
 * @throws {Response} - Redirect response for 401 Unauthorized (session expired)
 */
export async function apiFetch(path, options = {}) {
  
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const url = `${apiUrl}${path}`;

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const token = session?.access_token;

  const headers = {
    ...options.headers, 
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    const currentPath = window.location.pathname + window.location.search;
    throw redirect(`/login?redirect=${encodeURIComponent(currentPath)}`);
  }

  return response;
}