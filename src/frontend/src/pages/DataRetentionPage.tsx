import { Database, Clock, Shield, Eye, Lock, AlertTriangle, CheckCircle } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function DataRetentionPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Database className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Data & Retention
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent disclosure of what data we collect, what we don't store, and how long information is retained.
          </p>
        </div>

        {/* What We Collect */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Eye className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">What Data We Use Today</h2>
          </div>

          <div className="space-y-4">
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                Public Travel Profile
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Display name/username:</strong> Your chosen public identifier</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">General location:</strong> City and country only (never exact addresses)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Interests:</strong> Travel preferences you choose to share</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                Location During Active Sharing
              </h3>
              <p className="text-muted-foreground mb-3">
                When you explicitly start location sharing:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Real-time coordinates:</strong> Only while sharing is active</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Timestamp:</strong> When location was last updated</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Accuracy:</strong> GPS accuracy metadata</span>
                </li>
              </ul>
              <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
                <p className="text-sm font-medium text-foreground">
                  You control when sharing starts and stops. Location data is not collected when sharing is inactive.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                SOS Events
              </h3>
              <p className="text-muted-foreground mb-3">
                When you trigger an SOS alert:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Emergency coordinates:</strong> Location at time of SOS trigger</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Timestamp:</strong> When the alert was triggered</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong className="text-foreground">Status:</strong> Pending, acknowledged, or resolved</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* What We Don't Store */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">What We Do NOT Store</h2>
          </div>

          <div className="p-6 rounded-xl bg-destructive/5 border border-destructive/20">
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1 text-xl">✗</span>
                <span><strong className="text-foreground">Government ID images:</strong> We do not store photos or scans of passports, driver's licenses, or other identity documents</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1 text-xl">✗</span>
                <span><strong className="text-foreground">Full ID numbers:</strong> No social security numbers, passport numbers, or other government identifiers</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1 text-xl">✗</span>
                <span><strong className="text-foreground">Exact addresses:</strong> No home addresses, hotel names, or precise accommodation details</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1 text-xl">✗</span>
                <span><strong className="text-foreground">Real names by default:</strong> Your legal name is not required or stored in your public profile</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1 text-xl">✗</span>
                <span><strong className="text-foreground">Continuous location tracking:</strong> We only collect location when you explicitly start sharing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-destructive mt-1 text-xl">✗</span>
                <span><strong className="text-foreground">Payment information:</strong> No credit card numbers or financial data (no payments in MVP)</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Retention & Expiry */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Retention & Expiry Expectations</h2>
          </div>

          <div className="space-y-4">
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3">Ephemeral Sharing (24-48 hours)</h3>
              <p className="text-muted-foreground mb-3">
                Any sensitive data shared via temporary links or 1-to-1 sharing:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Expires automatically within 24-48 hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Not searchable or retrievable after expiration</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Screenshot-limited where technically possible</span>
                </li>
              </ul>
              <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
                <p className="text-sm font-medium text-foreground">
                  Privacy that forgets builds confidence.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3">Location Sharing Data</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Stored only while sharing is active</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Cleared when you stop sharing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Not used for historical tracking or analytics</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3">SOS Events</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Retained for safety and accountability purposes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>May be used for moderation and safety investigations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Accessible only to you and authorized safety personnel</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Internal Access Protection */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Internal Data Protection</h2>
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <p className="text-muted-foreground mb-4">
              Threats aren't only external users — sometimes it's internal access. Our commitment:
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                <span><strong className="text-foreground">Zero employee access to raw data:</strong> Staff cannot view sensitive user information without explicit authorization and audit trails</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                <span><strong className="text-foreground">Role-based permissions:</strong> Least-privilege access model for all internal systems</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                <span><strong className="text-foreground">Full audit logs:</strong> All data access is logged and monitored</span>
              </li>
            </ul>
            <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
              <p className="text-sm font-medium text-foreground">
                If staff can't snoop, users relax.
              </p>
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section className="mb-12">
          <div className="p-6 rounded-xl bg-warning/5 border border-warning/20">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-warning flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-3">Limitations & No Guarantees</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    <strong className="text-foreground">SoloSafe cannot guarantee:</strong>
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li>• Absolute security against all data breaches or unauthorized access</li>
                    <li>• Prevention of all malicious activity by users</li>
                    <li>• Complete anonymity or untraceable usage</li>
                    <li>• Protection against all forms of social engineering or deception</li>
                  </ul>
                  <p>
                    <strong className="text-foreground">Users should:</strong>
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li>• Contact local emergency services (911, 112, etc.) in immediate danger</li>
                    <li>• Use common sense and trust their instincts</li>
                    <li>• Verify recipients before sharing sensitive information</li>
                    <li>• Keep emergency contacts informed of travel plans</li>
                  </ul>
                  <p className="mt-4">
                    <strong className="text-foreground">Our commitment:</strong> Honesty over false security promises. We will always be transparent about what we can and cannot protect, and we will continuously improve our security and privacy practices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-6">
            Learn more about our trust and privacy practices
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/trust-privacy"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Trust & Privacy
            </Link>
            <Link
              to="/trust-roadmap"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-muted text-foreground font-medium hover:bg-muted/80 transition-colors"
            >
              Trust Roadmap
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
