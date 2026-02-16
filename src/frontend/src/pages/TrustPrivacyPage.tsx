import { Shield, Eye, Lock, UserCheck, AlertTriangle, CheckCircle } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function TrustPrivacyPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Trust & Privacy
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building trust without exposure. Understanding how SoloSafe protects your privacy while confirming you're real.
          </p>
        </div>

        {/* Core Principle */}
        <div className="mb-12 p-6 rounded-xl bg-primary/5 border border-primary/20">
          <div className="flex items-start gap-4">
            <Eye className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-3">Trust Without Exposure</h2>
              <p className="text-muted-foreground mb-4">
                The goal of SoloSafe is simple: <strong className="text-foreground">confirm real people</strong> without exposing personal life or movements.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">Verification answers "Are you real?"</p>
                </div>
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">NOT "Where are you staying?"</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Identity Verification */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <UserCheck className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Identity Verification — Done Safely</h2>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-destructive/5 border border-destructive/20">
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                What Breaks Trust
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Storing full government IDs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Showing real names or addresses</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Letting staff manually view documents</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-success/5 border border-success/20">
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                Our Approach
              </h3>
              <p className="text-muted-foreground mb-4">
                SoloSafe uses third-party KYC verification (planned) to extract only:
              </p>
              <ul className="space-y-2 text-muted-foreground mb-4">
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Age confirmation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Gender confirmation (optional)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Uniqueness hash (one person = one account)</span>
                </li>
              </ul>
              <div className="p-3 rounded-lg bg-background border border-border">
                <p className="text-sm font-medium text-foreground">
                  📌 The platform stores only a verified token, not the ID itself.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dual-Layer System */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Separate Identity from Profile</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-muted/30 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-3">Private Identity Layer</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Govt ID (temporary, not stored)</li>
                <li>• Phone + device binding (planned)</li>
                <li>• Encrypted, invisible to others</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-primary/5 border border-primary/20">
              <h3 className="text-lg font-semibold text-foreground mb-3">Public Travel Profile</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Username / Display name</li>
                <li>• Approximate age range</li>
                <li>• Interests</li>
                <li>• General location (city/country only)</li>
              </ul>
            </div>
          </div>

          <div className="mt-4 p-4 rounded-lg bg-background border border-border">
            <p className="text-sm font-medium text-foreground">
              👉 No public link between identity and travel profile.
            </p>
          </div>
        </section>

        {/* Travel Plan Privacy */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Travel Plan & Location Privacy</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-destructive/5 border border-destructive/20">
              <h3 className="text-lg font-semibold text-foreground mb-3">Default = Private</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>No hotel names</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>No exact dates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>No live location (unless you share)</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-success/5 border border-success/20">
              <h3 className="text-lg font-semibold text-foreground mb-3">What Can Be Shared Safely</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Destination city/country</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Time window (e.g., "late March")</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Exact details: manually, 1-to-1, temporary</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section className="mb-12">
          <div className="p-6 rounded-xl bg-warning/5 border border-warning/20">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-warning flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-3">What We Can and Cannot Guarantee</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    <strong className="text-foreground">SoloSafe is not a substitute for emergency services.</strong> In case of immediate danger, always contact local emergency services (911, 112, etc.) first.
                  </p>
                  <p>
                    We implement privacy-first design and security best practices, but no system is 100% secure. Users should:
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li>• Verify recipients before sharing location details</li>
                    <li>• Use common sense when meeting people from online platforms</li>
                    <li>• Keep emergency contacts informed of travel plans</li>
                    <li>• Trust your instincts and prioritize personal safety</li>
                  </ul>
                  <p>
                    <strong className="text-foreground">We do not guarantee:</strong> Prevention of all malicious activity, absolute anonymity, or protection against all forms of data breaches. We commit to transparency, continuous improvement, and user-first privacy practices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-6">
            Want to learn more about our data practices and retention policies?
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/data-retention"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Data & Retention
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
