/**
 * Authentication Loader Helper
 * 
 * Use in React Router clientLoader to protect routes from unauthorized access
 */

import { redirect } from "react-router";
import { supabase } from "./supabase";

/**
 * Checks if user is authenticated and redirects to login if not
 * @returns {Promise<object>} The authenticated user object
 * @throws {Response} Redirect response to login page if not authenticated
 */
export async function requireAuth() {
  const { data: { session } } = await supabase.auth.getSession();
  
  if (!session) {
    const currentPath = window.location.pathname + window.location.search;
    throw redirect(`/login?redirect=${encodeURIComponent(currentPath)}`);
  }
  
  return session.user;
}
