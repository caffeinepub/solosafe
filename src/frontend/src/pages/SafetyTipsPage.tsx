import { Shield, MapPin, Users, Phone, AlertTriangle, Eye, Lock, Wifi } from 'lucide-react';

export default function SafetyTipsPage() {
  const categories = [
    {
      icon: MapPin,
      title: 'Before You Travel',
      tips: [
        'Research your destination thoroughly, including local customs and laws',
        'Share your itinerary with trusted friends or family',
        'Make copies of important documents (passport, ID, insurance)',
        'Register with your embassy if traveling internationally',
        'Check travel advisories and health requirements',
      ],
    },
    {
      icon: Shield,
      title: 'Accommodation Safety',
      tips: [
        'Choose accommodations in safe, well-reviewed areas',
        'Check door locks and window security upon arrival',
        'Keep valuables in a safe or hidden from view',
        'Know emergency exits and evacuation routes',
        'Trust your instincts—if something feels off, find alternative lodging',
      ],
    },
    {
      icon: Eye,
      title: 'Staying Aware',
      tips: [
        'Stay alert and aware of your surroundings at all times',
        'Avoid displaying expensive jewelry, electronics, or large amounts of cash',
        'Keep your phone charged and have a portable charger',
        'Learn basic phrases in the local language, including "help"',
        'Avoid walking alone at night in unfamiliar areas',
      ],
    },
    {
      icon: Users,
      title: 'Social Interactions',
      tips: [
        'Be cautious when meeting new people, especially in isolated locations',
        'Don\'t share your accommodation details with strangers',
        'Watch your drinks and food in social settings',
        'Use official tour guides and transportation services',
        'Trust your gut—if someone makes you uncomfortable, remove yourself from the situation',
      ],
    },
    {
      icon: Wifi,
      title: 'Digital Safety',
      tips: [
        'Use a VPN when connecting to public Wi-Fi',
        'Enable two-factor authentication on important accounts',
        'Avoid accessing sensitive information on public networks',
        'Keep your location sharing limited to trusted contacts',
        'Back up important photos and documents to the cloud',
      ],
    },
    {
      icon: Phone,
      title: 'Emergency Preparedness',
      tips: [
        'Know local emergency numbers (police, ambulance, fire)',
        'Keep emergency contacts easily accessible',
        'Have a plan for what to do if you lose your phone or wallet',
        'Carry a small amount of local currency for emergencies',
        'Know the location of your country\'s embassy or consulate',
      ],
    },
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-12 md:py-16">
        <div className="container">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              <span>Safety Resources</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Safety Tips for Solo Travelers
            </h1>
            <p className="text-lg text-muted-foreground">
              Essential guidance to help you stay safe and confident while exploring the world alone.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          <div className="mb-8 p-4 rounded-lg bg-warning/10 border border-warning/20 flex items-start gap-3 max-w-4xl">
            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground mb-1">Important Disclaimer</p>
              <p className="text-sm text-muted-foreground">
                These tips are for general guidance only and are not a substitute for professional advice or emergency services. 
                Always call your local emergency number (911, 112, etc.) in case of immediate danger. SoloSafe is not responsible 
                for any outcomes resulting from following these suggestions.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-soft transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">{category.title}</h2>
                </div>
                <ul className="space-y-3">
                  {category.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                      <span className="text-sm text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 max-w-4xl">
            <div className="bg-card border border-border rounded-xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Remember</h2>
              <p className="text-muted-foreground mb-4">
                Your safety is the top priority. Trust your instincts—if something doesn't feel right, it probably isn't. 
                Don't be afraid to change plans, leave situations, or ask for help when needed.
              </p>
              <p className="text-muted-foreground">
                Solo travel can be incredibly rewarding and empowering. With proper preparation and awareness, 
                you can explore the world confidently and safely.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
