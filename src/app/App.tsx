import { RouterProvider } from 'react-router/dom'
import { Providers } from '@/app/providers'
import { router } from '@/app/router'
import { DesignSystemProvider } from '@/design-system/provider'
export default function App() {
  return (
    <Providers>
      <DesignSystemProvider>
        <RouterProvider router={router} />
      </DesignSystemProvider>
    </Providers>
  )
}
