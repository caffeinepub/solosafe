import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import AppLayout from './components/AppLayout';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import SafetyTipsPage from './pages/SafetyTipsPage';
import SafeStaysPage from './pages/SafeStaysPage';
import LocalGuidesPage from './pages/LocalGuidesPage';
import ShareViewerPage from './pages/ShareViewerPage';
import TrustPrivacyPage from './pages/TrustPrivacyPage';
import TrustRoadmapComingSoonPage from './pages/TrustRoadmapComingSoonPage';
import DataRetentionPage from './pages/DataRetentionPage';
import CommunityGroupsPage from './pages/CommunityGroupsPage';
import VerificationGateModal from './components/verification/VerificationGateModal';
import NicknameSetupModal from './components/onboarding/NicknameSetupModal';

function OnboardingGates() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  
  const isAuthenticated = !!identity;

  // Show verification gate if authenticated but no verification submitted
  const needsVerification = isAuthenticated && 
    !profileLoading && 
    isFetched && 
    userProfile !== null && 
    userProfile !== undefined &&
    userProfile.verificationStatus.verifiedBy === 'Pending';

  // Show nickname setup if verified but no display name set
  const needsNickname = isAuthenticated && 
    !profileLoading && 
    isFetched && 
    userProfile !== null && 
    userProfile !== undefined &&
    userProfile.verificationStatus.verifiedBy !== 'Pending' &&
    (!userProfile.publicProfile.displayName || userProfile.publicProfile.displayName === '');

  if (needsVerification) {
    return <VerificationGateModal />;
  }

  if (needsNickname) {
    return <NicknameSetupModal />;
  }

  return null;
}

const rootRoute = createRootRoute({
  component: () => (
    <AppLayout>
      <OnboardingGates />
      <Outlet />
    </AppLayout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: DashboardPage,
});

const safetyTipsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/safety-tips',
  component: SafetyTipsPage,
});

const safeStaysRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/safe-stays',
  component: SafeStaysPage,
});

const localGuidesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/local-guides',
  component: LocalGuidesPage,
});

const communityGroupsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/community',
  component: CommunityGroupsPage,
});

const shareViewerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/share/$token',
  component: ShareViewerPage,
});

const trustPrivacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/trust-privacy',
  component: TrustPrivacyPage,
});

const trustRoadmapRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/trust-roadmap',
  component: TrustRoadmapComingSoonPage,
});

const dataRetentionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/data-retention',
  component: DataRetentionPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRoute,
  safetyTipsRoute,
  safeStaysRoute,
  localGuidesRoute,
  communityGroupsRoute,
  shareViewerRoute,
  trustPrivacyRoute,
  trustRoadmapRoute,
  dataRetentionRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
