export const publicRoutes = [
  { path: '/', element: 'Landing' },
  { path: '/login', element: 'Login' },
]

export const protectedRoutes = [
  { path: '/dashboard', element: 'Dashboard' },
  { path: '/letters', element: 'Letters' },
  { path: '/letters/:id', element: 'Letters' },
  { path: '/write-letter', element: 'WriteLetter' },
  { path: '/write-letter/:id', element: 'WriteLetter' },
  { path: '/journal', element: 'Journal' },
  { path: '/gallery', element: 'Gallery' },
  { path: '/timeline', element: 'Timeline' },
  { path: '/partner', element: 'Partner' },
  { path: '/settings', element: 'Settings' },
]

/** Earlier paths kept alive so old links still land on the letter desk. */
export const legacyRedirects = [
  { path: '/editor', to: '/write-letter' },
  { path: '/editor/:id', to: '/write-letter/:id' },
]

export const allRoutes = [...publicRoutes, ...protectedRoutes]
