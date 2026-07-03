export const publicRoutes = [
  { path: '/', element: 'Landing' },
  { path: '/login', element: 'Login' },
]

export const protectedRoutes = [
  { path: '/dashboard', element: 'Dashboard' },
  { path: '/letters', element: 'Letters' },
  { path: '/journal', element: 'Journal' },
  { path: '/gallery', element: 'Gallery' },
  { path: '/timeline', element: 'Timeline' },
  { path: '/partner', element: 'Partner' },
  { path: '/settings', element: 'Settings' },
]

export const allRoutes = [...publicRoutes, ...protectedRoutes]
