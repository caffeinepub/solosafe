import { useState, useEffect, useCallback } from 'react';
import { MapPin, Play, Square, Loader2, AlertCircle, CheckCircle, Copy, ExternalLink, Info } from 'lucide-react';
import { useStartLocationSharing, useStopLocationSharing, useUpdateLocation, useGetCurrentLocation } from '../../hooks/useQueries';

export default function LocationSharingPanel() {
  const [isSharing, setIsSharing] = useState(false);
  const [lastCoords, setLastCoords] = useState<{ latitude: number; longitude: number; time: Date } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [watchId, setWatchId] = useState<number | null>(null);

  const startSharingMutation = useStartLocationSharing();
  const stopSharingMutation = useStopLocationSharing();
  const updateLocationMutation = useUpdateLocation();
  const { data: currentLocation } = useGetCurrentLocation();

  useEffect(() => {
    if (currentLocation && '__kind__' in currentLocation && currentLocation.__kind__ === 'active' && currentLocation.active.currentCoordinates) {
      const coords = currentLocation.active.currentCoordinates;
      setLastCoords({
        latitude: coords.latitude,
        longitude: coords.longitude,
        time: new Date(Number(coords.time) / 1000000),
      });
    }
  }, [currentLocation]);

  const updatePosition = useCallback(async (position: GeolocationPosition) => {
    try {
      const coords = await updateLocationMutation.mutateAsync({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
      });
      
      setLastCoords({
        latitude: coords.latitude,
        longitude: coords.longitude,
        time: new Date(Number(coords.time) / 1000000),
      });
      setError(null);
    } catch (err: any) {
      console.error('Failed to update location:', err);
      setError('Failed to update location');
    }
  }, [updateLocationMutation]);

  const handleStartSharing = async () => {
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    try {
      await startSharingMutation.mutateAsync();
      
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          await updatePosition(position);
          
          const id = navigator.geolocation.watchPosition(
            updatePosition,
            (err) => {
              console.error('Geolocation error:', err);
              setError('Unable to access your location. Please check permissions.');
            },
            {
              enableHighAccuracy: true,
              maximumAge: 30000,
              timeout: 27000,
            }
          );
          
          setWatchId(id);
          setIsSharing(true);
        },
        (err) => {
          console.error('Initial geolocation error:', err);
          setError('Unable to access your location. Please enable location permissions.');
          stopSharingMutation.mutate();
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
        }
      );
    } catch (err: any) {
      console.error('Failed to start sharing:', err);
      setError(err.message || 'Failed to start location sharing');
    }
  };

  const handleStopSharing = async () => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    
    try {
      await stopSharingMutation.mutateAsync();
      setIsSharing(false);
      setError(null);
    } catch (err: any) {
      console.error('Failed to stop sharing:', err);
      setError('Failed to stop location sharing');
    }
  };

  const copyCoordinates = () => {
    if (lastCoords) {
      const text = `${lastCoords.latitude.toFixed(6)}, ${lastCoords.longitude.toFixed(6)}`;
      navigator.clipboard.writeText(text);
    }
  };

  const openInMaps = () => {
    if (lastCoords) {
      const url = `https://www.openstreetmap.org/?mlat=${lastCoords.latitude}&mlon=${lastCoords.longitude}&zoom=15`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-soft">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">Location Sharing</h2>
          <p className="text-sm text-muted-foreground">Share your real-time location</p>
        </div>
      </div>

      <div className="mb-4 p-3 rounded-lg bg-primary/5 border border-primary/20 flex items-start gap-2">
        <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <div className="text-xs text-muted-foreground">
          <p className="font-medium text-foreground mb-1">Privacy Defaults</p>
          <p>Location sharing is <strong>private by default</strong>. You control when sharing starts and stops. We never share hotel names, exact dates, or live location publicly unless you explicitly choose to share.</p>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {isSharing && (
        <div className="mb-4 p-3 rounded-lg bg-success/10 border border-success/20 flex items-start gap-2">
          <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
          <p className="text-sm text-success font-medium">Location sharing active</p>
        </div>
      )}

      {lastCoords && (
        <div className="mb-4 p-4 rounded-lg bg-muted/50 border border-border space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Current Location</span>
            <span className="text-xs text-muted-foreground">
              {lastCoords.time.toLocaleTimeString()}
            </span>
          </div>
          <div className="font-mono text-sm text-foreground">
            {lastCoords.latitude.toFixed(6)}, {lastCoords.longitude.toFixed(6)}
          </div>
          <div className="flex gap-2 pt-2">
            <button
              onClick={copyCoordinates}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-background border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors"
            >
              <Copy className="w-4 h-4" />
              Copy
            </button>
            <button
              onClick={openInMaps}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-background border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              View Map
            </button>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        {!isSharing ? (
          <button
            onClick={handleStartSharing}
            disabled={startSharingMutation.isPending}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {startSharingMutation.isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Starting...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Start Sharing
              </>
            )}
          </button>
        ) : (
          <button
            onClick={handleStopSharing}
            disabled={stopSharingMutation.isPending}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-destructive text-destructive-foreground font-medium hover:bg-destructive/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {stopSharingMutation.isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Stopping...
              </>
            ) : (
              <>
                <Square className="w-5 h-5" />
                Stop Sharing
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
