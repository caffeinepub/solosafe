import { Shield, Users, Star, Flag, AlertOctagon, FileText, Clock } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function TrustRoadmapComingSoonPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Trust Roadmap
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our commitment to building a safer, more trustworthy platform for solo travelers.
          </p>
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-warning/10 border border-warning/20">
            <Clock className="w-4 h-4 text-warning" />
            <span className="text-sm font-medium text-warning">Coming Soon</span>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mb-12 p-6 rounded-xl bg-primary/5 border border-primary/20">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Note:</strong> The features described on this page are planned for future releases and are not currently active. No third-party KYC, AI moderation, or external services are integrated at this time. This page serves as a transparency roadmap for our trust and safety initiatives.
          </p>
        </div>

        {/* Community-Driven Trust */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Community-Driven Trust</h2>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3">Reputation System</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Post-trip reviews:</strong> Share experiences after traveling together</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Verified trip history:</strong> Build credibility through completed trips</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Community endorsements:</strong> Trusted members can endorse others</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-3 mb-3">
                <Star className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Vouching System</h3>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Trusted users can vouch for newcomers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Build small verified travel circles</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>People trust people, not just apps</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Structured Connections */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Flag className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Reduce Stranger Risk with Structure</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3">Destination-Based Groups</h3>
              <p className="text-sm text-muted-foreground">
                Connect with other travelers heading to the same destination. Share tips, coordinate meetups, and build trust before arrival.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3">Group Meetups First</h3>
              <p className="text-sm text-muted-foreground">
                Encourage group meetups before 1-on-1 interactions. Safety in numbers reduces risk and builds community.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border md:col-span-2">
              <h3 className="text-lg font-semibold text-foreground mb-3">Local Ambassadors</h3>
              <p className="text-sm text-muted-foreground">
                Trusted, verified users in each destination who can provide local guidance, safety tips, and serve as community anchors.
              </p>
            </div>
          </div>
        </section>

        {/* Moderation & Enforcement */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <AlertOctagon className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Strong Moderation & Zero Tolerance</h2>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3">Rapid Response</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">24-48 hour report resolution target:</strong> Fast action on safety concerns</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">AI + human moderation:</strong> Automated detection with human review</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Device- and ID-linked bans:</strong> Prevent repeat offenders from creating new accounts</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-3 mb-3">
                <FileText className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Transparency Reports</h3>
              </div>
              <p className="text-muted-foreground mb-3">
                Regular public transparency reports will include:
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Number of reports received and resolved</li>
                <li>• Types of violations and enforcement actions</li>
                <li>• Average response times</li>
                <li>• Community safety metrics</li>
              </ul>
              <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
                <p className="text-sm font-medium text-foreground">
                  Visible enforcement = perceived safety
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Note */}
        <div className="p-6 rounded-xl bg-muted/30 border border-border text-center">
          <h3 className="text-lg font-semibold text-foreground mb-3">Development Timeline</h3>
          <p className="text-muted-foreground mb-4">
            These features are being developed in phases. We're committed to building them thoughtfully and securely, with user privacy and safety as our top priorities.
          </p>
          <p className="text-sm text-muted-foreground">
            Want to stay updated? Check back regularly or follow our progress.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Learn more about our privacy practices and data policies
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/trust-privacy"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Trust & Privacy
            </Link>
            <Link
              to="/data-retention"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-muted text-foreground font-medium hover:bg-muted/80 transition-colors"
            >
              Data & Retention
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
