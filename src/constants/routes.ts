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

export const APP_ROUTES = {
  login: '/app/login',
  register: '/app/register',
  acceptInvitation: '/app/accept-invitation',
  dashboard: '/app/dashboard',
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
  admin: '/app/admin',
  adminFamilies: '/app/admin/families',
  adminUsers: '/app/admin/users',
} as const;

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
