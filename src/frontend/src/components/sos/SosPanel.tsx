import { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Loader2, XCircle } from 'lucide-react';
import { useTriggerSos, useGetSosStatus } from '../../hooks/useQueries';
import EmergencyChecklist from './EmergencyChecklist';
import type { SosEvent } from '../../backend';

export default function SosPanel() {
  const [showChecklist, setShowChecklist] = useState(false);
  const triggerSosMutation = useTriggerSos();
  const { data: sosStatus, refetch: refetchSosStatus } = useGetSosStatus();

  useEffect(() => {
    if (sosStatus && sosStatus.status === 'pending') {
      setShowChecklist(true);
    }
  }, [sosStatus]);

  const handleTriggerSos = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          await triggerSosMutation.mutateAsync({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setShowChecklist(true);
          refetchSosStatus();
        } catch (err: any) {
          console.error('Failed to trigger SOS:', err);
          alert('Failed to trigger SOS. Please try again.');
        }
      },
      (err) => {
        console.error('Geolocation error:', err);
        alert('Unable to access your location. Please enable location permissions and try again.');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    );
  };

  const handleResolve = () => {
    setShowChecklist(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-warning';
      case 'acknowledged':
        return 'text-primary';
      case 'resolved':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return AlertCircle;
      case 'acknowledged':
        return AlertCircle;
      case 'resolved':
        return CheckCircle;
      default:
        return XCircle;
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-soft">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
          <AlertCircle className="w-5 h-5 text-destructive" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">Emergency SOS</h2>
          <p className="text-sm text-muted-foreground">Get help when you need it</p>
        </div>
      </div>

      {sosStatus && sosStatus.status !== 'resolved' && (
        <div className="mb-6 p-4 rounded-lg bg-warning/10 border border-warning/20">
          <div className="flex items-start gap-3 mb-3">
            {(() => {
              const StatusIcon = getStatusIcon(sosStatus.status);
              return <StatusIcon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${getStatusColor(sosStatus.status)}`} />;
            })()}
            <div className="flex-1">
              <p className="font-semibold text-foreground">SOS Active</p>
              <p className="text-sm text-muted-foreground">
                Status: <span className={`font-medium ${getStatusColor(sosStatus.status)}`}>
                  {sosStatus.status.charAt(0).toUpperCase() + sosStatus.status.slice(1)}
                </span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Triggered: {new Date(Number(sosStatus.timestamp) / 1000000).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}

      {showChecklist ? (
        <div className="space-y-4">
          <EmergencyChecklist />
          <button
            onClick={handleResolve}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-success text-success-foreground font-medium hover:bg-success/90 transition-colors"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Mark as Resolved</span>
          </button>
        </div>
      ) : (
        <>
          <button
            onClick={handleTriggerSos}
            disabled={triggerSosMutation.isPending}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-destructive text-destructive-foreground font-medium hover:bg-destructive/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm mb-4"
          >
            {triggerSosMutation.isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Triggering SOS...</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5" />
                <span>Trigger Emergency SOS</span>
              </>
            )}
          </button>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm text-muted-foreground">
              Press the SOS button if you're in an emergency situation. This will record your location and display safety guidance.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
