import { Shield, AlertCircle, Loader2 } from 'lucide-react';
import { useGetLocalStays } from '../hooks/useQueries';
import LocalStayCard from '../components/safe-stays/LocalStayCard';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function SafeStaysPage() {
  const { data: stays, isLoading, error } = useGetLocalStays();

  return (
    <div className="container py-8 md:py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Safe Stays</h1>
              <p className="text-muted-foreground mt-1">Verified local accommodations</p>
            </div>
          </div>

          <Alert className="mt-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <p className="font-medium mb-1">Browse Only - No Booking</p>
              <p className="text-sm">
                This is a directory of verified local stays. Contact hosts directly using the provided information. 
                <strong> SoloSafe does not process bookings or payments.</strong>
              </p>
            </AlertDescription>
          </Alert>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Failed to load stays. Please try again later.
            </AlertDescription>
          </Alert>
        )}

        {!isLoading && !error && stays && stays.length === 0 && (
          <div className="text-center py-12">
            <Shield className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Stays Available</h3>
            <p className="text-muted-foreground">Check back soon for verified local accommodations.</p>
          </div>
        )}

        {!isLoading && !error && stays && stays.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stays.map((stay) => (
              <LocalStayCard key={stay.stayId} stay={stay} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
