import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import { Shield, AlertTriangle } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import LocationSharingPanel from '../components/location/LocationSharingPanel';
import SosPanel from '../components/sos/SosPanel';

export default function DashboardPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;

  // Check if verification is needed
  const needsVerification = isAuthenticated && 
    !profileLoading && 
    isFetched && 
    userProfile !== null && 
    userProfile !== undefined &&
    userProfile.verificationStatus.verifiedBy === 'Pending';

  if (!isAuthenticated) {
    return (
      <div className="container py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-warning/10 flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-8 h-8 text-warning" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">Authentication Required</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Please sign in to access your safety dashboard and features.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  if (needsVerification) {
    return (
      <div className="container py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">Verification Required</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Please complete identity verification to access the dashboard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Welcome back{userProfile?.publicProfile.displayName ? `, ${userProfile.publicProfile.displayName}` : ''}
            </h1>
            <p className="text-muted-foreground mt-1">Your personal safety dashboard</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LocationSharingPanel />
        <SosPanel />
      </div>
    </div>
  );
}
