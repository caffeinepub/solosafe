import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetVerifiedGuides } from '../hooks/useQueries';
import { MapPin, Loader2, UserCheck } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import LocalGuideCard from '../components/local-guides/LocalGuideCard';

export default function LocalGuidesPage() {
  const { identity } = useInternetIdentity();
  const { data: guides, isLoading, error } = useGetVerifiedGuides();

  const isAuthenticated = !!identity;

  return (
    <div className="container py-8 md:py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Verified Local Guides</h1>
              <p className="text-muted-foreground mt-1">Connect with trusted local experts</p>
            </div>
          </div>

          {!isAuthenticated && (
            <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
              <p className="text-sm text-muted-foreground">
                <Link to="/" className="font-medium text-primary hover:underline">
                  Sign in
                </Link>{' '}
                to connect with local guides and access more features.
              </p>
            </div>
          )}
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-destructive">Failed to load guides. Please try again later.</p>
          </div>
        )}

        {!isLoading && !error && guides && guides.length === 0 && (
          <div className="text-center py-12">
            <UserCheck className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Verified Guides Yet</h3>
            <p className="text-muted-foreground">Check back soon for verified local guides in your area.</p>
          </div>
        )}

        {!isLoading && !error && guides && guides.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guides.map((guide) => (
              <LocalGuideCard key={guide.guideId} guide={guide} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
