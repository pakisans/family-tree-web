/**
 * Typed route constants and builder functions.
 *
 * PUBLIC routes: live under /[locale]/ — use the locale-aware Link from src/i18n/navigation.ts.
 * APP routes: live under /app/ — use next/link directly.
 *
 * Builder functions return the path string; locale is handled by next-intl's <Link>.
 */

// ---------------------------------------------------------------------------
// Public routes (locale-prefix handled by next-intl)
// ---------------------------------------------------------------------------

export const PUBLIC_ROUTES = {
  home: '/',
  families: '/families',
  family: (slug: string) => `/families/${slug}`,
  familyTree: (slug: string) => `/families/${slug}/tree`,
  person: (slug: string, personId: string) =>
    `/families/${slug}/person/${personId}`,
  about: '/about',
  donate: '/donate',
} as const;

// ---------------------------------------------------------------------------
// App routes (no locale prefix)
// ---------------------------------------------------------------------------

export const APP_ROUTES = {
  // Auth
  login: '/app/login',
  register: '/app/register',
  acceptInvitation: '/app/accept-invitation',

  // Authenticated core
  dashboard: '/app/dashboard',

  // Families
  families: '/app/families',
  familyNew: '/app/families/new',
  family: (id: string) => `/app/families/${id}`,
  familySettings: (id: string) => `/app/families/${id}/settings`,
  familyMembers: (id: string) => `/app/families/${id}/members`,
  familyMemberNew: (id: string) => `/app/families/${id}/members/new`,
  familyMember: (id: string, personId: string) =>
    `/app/families/${id}/members/${personId}`,
  familyMemberEdit: (id: string, personId: string) =>
    `/app/families/${id}/members/${personId}/edit`,
  familyRelationships: (id: string) => `/app/families/${id}/relationships`,
  familyUnions: (id: string) => `/app/families/${id}/unions`,
  familyCollaborators: (id: string) => `/app/families/${id}/collaborators`,
  familyTree: (id: string) => `/app/families/${id}/tree`,

  // Admin
  admin: '/app/admin',
  adminFamilies: '/app/admin/families',
  adminUsers: '/app/admin/users',
} as const;

// ---------------------------------------------------------------------------
// API routes (BFF — Next.js Route Handlers)
// ---------------------------------------------------------------------------

export const API_ROUTES = {
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
    session: '/api/auth/session',
    acceptInvitation: '/api/auth/accept-invitation',
  },
} as const;
