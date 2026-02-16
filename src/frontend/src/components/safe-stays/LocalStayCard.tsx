import { MapPin, DollarSign, CheckCircle2, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { LocalStay } from '../../backend';

interface LocalStayCardProps {
  stay: LocalStay;
}

export default function LocalStayCard({ stay }: LocalStayCardProps) {
  return (
    <Card className="hover:shadow-medium transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-lg">{stay.hostName}</CardTitle>
          {stay.isVerified && (
            <Badge variant="default" className="flex items-center gap-1 shrink-0">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4 shrink-0" />
          <span>{stay.location}</span>
        </div>

        <p className="text-sm text-foreground">{stay.description}</p>

        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <DollarSign className="w-4 h-4 shrink-0" />
          <span>${stay.pricePerNight} per night</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2 border-t border-border">
          <Mail className="w-4 h-4 shrink-0" />
          <span className="truncate">{stay.contactInfo}</span>
        </div>
      </CardContent>
    </Card>
  );
}
