import { useParams } from '@tanstack/react-router';
import { MapPin, ExternalLink, AlertCircle, Clock, Info } from 'lucide-react';

export default function ShareViewerPage() {
  const { token } = useParams({ from: '/share/$token' });

  // Note: Backend doesn't have share token functionality yet
  // This is a placeholder UI for the planned feature

  return (
    <div className="container py-16">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card border border-border rounded-xl p-8 shadow-soft">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Shared Location</h1>
              <p className="text-sm text-muted-foreground">View real-time location</p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 flex items-start gap-3 mb-6">
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground mb-1">Ephemeral Sharing (24-48 hours)</p>
              <p className="text-sm text-muted-foreground">
                Shared location access is temporary and auto-expires within 24-48 hours. This link is not searchable or permanent. Always verify the recipient before sharing.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-warning/10 border border-warning/20 flex items-start gap-3 mb-6">
            <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground mb-1">Feature Coming Soon</p>
              <p className="text-sm text-muted-foreground">
                Share token functionality is not yet implemented in the backend. This feature will allow users to share their location via a secure, time-limited link.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <p className="text-xs text-muted-foreground mb-2">Share Token</p>
              <p className="text-sm font-mono text-foreground break-all">{token}</p>
            </div>

            <div className="text-center py-8">
              <p className="text-muted-foreground">
                Once implemented, this page will display the shared location coordinates and provide a link to view them on OpenStreetMap.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
