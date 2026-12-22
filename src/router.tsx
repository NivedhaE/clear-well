import { createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router'
import Home from './pages/Home'
import Thanks from './pages/Thanks'

const rootRoute = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: () => (
    <main className="grid min-h-svh place-items-center p-6 text-center">
      <div>
        <h1 className="font-display text-5xl">Page not found</h1>
        <Link to="/" className="mt-6 inline-block rounded-full bg-coral px-7 py-3 font-semibold text-white">
          Back to home
        </Link>
      </div>
    </main>
  ),
})

const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home })
const thanksRoute = createRoute({ getParentRoute: () => rootRoute, path: '/thanks', component: Thanks })

const routeTree = rootRoute.addChildren([indexRoute, thanksRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
