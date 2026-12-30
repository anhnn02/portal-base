export const STORAGE_KEYS = {
  // =====================================================
  // Auth
  // =====================================================
  AUTH_TOKEN: 'cms.auth.token',
  REFRESH_TOKEN: 'cms.auth.refresh',
  USER_INFO: 'cms.auth.user',

  // =====================================================
  // App preferences
  // =====================================================
  THEME: 'cms.app.theme',
  LOCALE: 'cms.app.locale',
  SIDEBAR_COLLAPSED: 'cms.app.sidebar.collapsed',

  // =====================================================
  // Session (tab-specific, dùng sessionStorage)
  // =====================================================
  SESSION_ID: 'cms.session.id',
  LAST_VISITED_ROUTE: 'cms.session.lastRoute',
} as const;
