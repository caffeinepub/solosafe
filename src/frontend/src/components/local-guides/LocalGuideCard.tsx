import { MapPin, Languages, Star, Shield, CheckCircle } from 'lucide-react';
import type { LocalGuide } from '../../backend';
import { Badge } from '@/components/ui/badge';

interface LocalGuideCardProps {
  guide: LocalGuide;
}

export default function LocalGuideCard({ guide }: LocalGuideCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-medium transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-bold text-foreground">{guide.username}</h3>
            {guide.verified && (
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 text-success">
                <CheckCircle className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">Verified</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{guide.location}</span>
          </div>
        </div>
        {guide.rating && (
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-warning/10">
            <Star className="w-4 h-4 text-warning fill-warning" />
            <span className="text-sm font-medium text-foreground">{guide.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{guide.description}</p>

      <div className="space-y-3">
        {guide.languages.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
              <Languages className="w-3.5 h-3.5" />
              <span>Languages</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {guide.languages.map((lang) => (
                <Badge key={lang} variant="secondary" className="text-xs">
                  {lang}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {guide.skills.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
              <Shield className="w-3.5 h-3.5" />
              <span>Skills</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {guide.skills.map((skill) => (
                <Badge key={skill} variant="outline" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
