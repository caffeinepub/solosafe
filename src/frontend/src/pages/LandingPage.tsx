import { Link } from '@tanstack/react-router';
import { Shield, MapPin, AlertCircle, ArrowRight, CheckCircle } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function LandingPage() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const features = [
    {
      icon: MapPin,
      title: 'Real-Time Location Sharing',
      description: 'Share your location with trusted contacts. They can track your journey in real-time for peace of mind.',
    },
    {
      icon: AlertCircle,
      title: 'Emergency SOS',
      description: 'One-tap emergency assistance with instant alerts and guided safety checklists when you need help.',
    },
    {
      icon: Shield,
      title: 'Safety Tips & Guidance',
      description: 'Access practical safety advice tailored for solo travelers exploring unfamiliar destinations.',
    },
  ];

  const benefits = [
    'Travel with confidence knowing help is always one tap away',
    'Keep loved ones informed of your whereabouts',
    'Access safety resources anytime, anywhere',
    'Built specifically for solo travelers',
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Shield className="w-4 h-4" />
                <span>Your Safety Companion</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight">
                Travel Solo,
                <br />
                <span className="text-primary">Never Alone</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                SoloSafe empowers solo travelers with real-time location tracking, emergency assistance, and safety resources—giving you confidence to explore the world.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                {isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    Go to Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
                <Link
                  to="/safety-tips"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border bg-background text-foreground font-medium hover:bg-accent transition-colors"
                >
                  View Safety Tips
                </Link>
              </div>
            </div>

            <div className="relative lg:block hidden">
              <div className="relative rounded-2xl overflow-hidden shadow-medium">
                <img
                  src="/assets/generated/solosafe-hero.dim_1600x900.png"
                  alt="Solo traveler exploring safely"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Everything You Need to Travel Safely
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our MVP focuses on the essentials: location tracking and emergency assistance to keep you safe.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-soft transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Why Solo Travelers Choose SoloSafe
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <p className="text-foreground">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 shadow-soft">
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to explore with confidence?</h3>
              <p className="text-muted-foreground mb-6">
                Join SoloSafe today and experience worry-free solo travel. Sign in to access location sharing and emergency features.
              </p>
              {!isAuthenticated && (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-sm w-full sm:w-auto"
                >
                  Sign In to Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
