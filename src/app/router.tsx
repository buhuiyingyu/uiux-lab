import { createHashRouter, Navigate } from 'react-router'
import { AppLayout } from '@/studio/layout/app-layout'
import { RouteError } from '@/pages/route-error'
export const router = createHashRouter([
  {
    Component: AppLayout,
    hydrateFallbackElement: (
      <div
        role="status"
        className="flex min-h-svh items-center justify-center text-sm text-muted-foreground"
      >
        正在加载应用…
      </div>
    ),
    ErrorBoundary: RouteError,
    children: [
      {
        index: true,
        lazy: async () => ({
          Component: (await import('@/pages/home')).default,
        }),
      },
      {
        path: 'components/button-group',
        element: <Navigate to="/components/button" replace />,
      },
      {
        path: 'components/:componentId',
        lazy: async () => ({
          Component: (await import('@/pages/design-studio')).default,
        }),
      },
      {
        path: 'specifications',
        lazy: async () => ({
          Component: (await import('@/pages/specifications')).default,
        }),
      },
      {
        path: 'components',
        element: <Navigate to="/components/button" replace />,
      },
      {
        path: '*',
        lazy: async () => ({
          Component: (await import('@/pages/not-found')).default,
        }),
      },
    ],
  },
])
