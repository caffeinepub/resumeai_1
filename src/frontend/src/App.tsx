import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { DashboardPage } from "./pages/DashboardPage";
import { DownloadHistoryPage } from "./pages/DownloadHistoryPage";
import { LandingPage } from "./pages/LandingPage";
import { ResumeEditorPage } from "./pages/ResumeEditorPage";
import { ResumeViewPage } from "./pages/ResumeViewPage";
import { UpgradePage } from "./pages/UpgradePage";

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { identity, isInitializing } = useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  if (isInitializing) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    throw redirect({ to: "/" });
  }

  return <>{children}</>;
}

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <AuthGuard>
      <DashboardPage />
    </AuthGuard>
  ),
});

const resumeNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/resume/new",
  component: () => (
    <AuthGuard>
      <ResumeEditorPage />
    </AuthGuard>
  ),
});

const resumeEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/resume/$id/edit",
  component: () => (
    <AuthGuard>
      <ResumeEditorPage />
    </AuthGuard>
  ),
});

const resumeViewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/resume/$id",
  component: () => (
    <AuthGuard>
      <ResumeViewPage />
    </AuthGuard>
  ),
});

const historyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/history",
  component: () => (
    <AuthGuard>
      <DownloadHistoryPage />
    </AuthGuard>
  ),
});

const upgradeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/upgrade",
  component: () => (
    <AuthGuard>
      <UpgradePage />
    </AuthGuard>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRoute,
  resumeNewRoute,
  resumeEditRoute,
  resumeViewRoute,
  historyRoute,
  upgradeRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
