import { Phone, Users, MapPin, Shield, AlertTriangle } from 'lucide-react';

export default function EmergencyChecklist() {
  const steps = [
    {
      icon: Phone,
      title: 'Call Emergency Services',
      description: 'Dial your local emergency number (911, 112, etc.) immediately if you are in immediate danger.',
    },
    {
      icon: MapPin,
      title: 'Move to Safety',
      description: 'If possible, move to a well-lit, public area with other people around.',
    },
    {
      icon: Users,
      title: 'Contact Trusted Person',
      description: 'Call or message a trusted friend or family member about your situation.',
    },
    {
      icon: Shield,
      title: 'Stay Aware',
      description: 'Keep your phone charged and stay alert to your surroundings.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-lg bg-warning/10 border border-warning/20 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-foreground mb-1">Important Disclaimer</p>
          <p className="text-xs text-muted-foreground">
            SoloSafe is not a substitute for emergency services. Always call your local emergency number first in case of immediate danger.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Emergency Checklist</h3>
        {steps.map((step, index) => (
          <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <step.icon className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground text-sm">{step.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
