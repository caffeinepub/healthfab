import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, Crown, Loader2, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { MembershipStatus } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetCallerUserProfile,
  useUpgradeMembership,
} from "../hooks/useQueries";

export default function PricingPage() {
  const { identity } = useInternetIdentity();
  const { data: profile } = useGetCallerUserProfile();
  const upgradeMembership = useUpgradeMembership();

  const isPremium = profile?.membershipStatus === MembershipStatus.premium;

  const handleUpgrade = async () => {
    if (!identity) {
      toast.error("Please sign in first.");
      return;
    }
    try {
      await upgradeMembership.mutateAsync(identity.getPrincipal());
      toast.success("Welcome to Premium! Enjoy unlimited consultations.");
    } catch {
      toast.error("Failed to upgrade. Please try again.");
    }
  };

  const freeFeatures = [
    "2 consultations at very low cost",
    "ENT & Physiotherapy guidance",
    "Instant AI-assisted advice",
    "Consultation history (2 entries)",
  ];

  const premiumFeatures = [
    "Unlimited consultations",
    "ENT & Physiotherapy guidance",
    "Instant AI-assisted advice",
    "Full consultation history",
    "Priority support",
    "Regular follow-up reminders",
    "Detailed health reports",
  ];

  return (
    <main className="container mx-auto px-4 py-10 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <Badge className="mb-4 bg-accent text-accent-foreground border-0">
          Transparent Pricing
        </Badge>
        <h1 className="font-display text-4xl md:text-5xl text-teal-900 mb-4">
          Simple, Affordable Plans
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Start for free. Upgrade when you need more. Healthcare guidance that
          fits your budget.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* Free Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          data-ocid="pricing.item.1"
        >
          <Card className="h-full shadow-card rounded-2xl border-border">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <CardTitle className="font-display text-xl">
                    Free Plan
                  </CardTitle>
                  <CardDescription>Get started affordably</CardDescription>
                </div>
              </div>
              <div className="mt-2">
                <span className="font-display text-4xl text-foreground">
                  Low Cost
                </span>
                <p className="text-sm text-muted-foreground mt-1">
                  Per consultation · First 2 only
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                {freeFeatures.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {!identity ? (
                <Button
                  variant="outline"
                  className="w-full"
                  disabled
                  data-ocid="pricing.secondary_button"
                >
                  Sign in to Get Started
                </Button>
              ) : !isPremium ? (
                <Button
                  variant="outline"
                  className="w-full"
                  disabled
                  data-ocid="pricing.secondary_button"
                >
                  Current Plan
                </Button>
              ) : (
                <Badge
                  variant="secondary"
                  className="w-full justify-center py-2"
                >
                  Previously Used
                </Badge>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Premium Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          data-ocid="pricing.item.2"
        >
          <Card className="h-full rounded-2xl border-primary/30 shadow-card-hover relative overflow-hidden">
            {/* Popular badge */}
            <div className="absolute top-0 right-0">
              <div className="teal-gradient text-white text-xs font-semibold px-4 py-1.5 rounded-bl-xl">
                MOST POPULAR
              </div>
            </div>

            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl teal-gradient flex items-center justify-center">
                  <Crown className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="font-display text-xl">
                    Premium Plan
                  </CardTitle>
                  <CardDescription>For ongoing health support</CardDescription>
                </div>
              </div>
              <div className="mt-2">
                <span className="font-display text-4xl text-foreground">
                  Membership
                </span>
                <p className="text-sm text-muted-foreground mt-1">
                  One-time upgrade · Unlimited access
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                {premiumFeatures.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              {isPremium ? (
                <div
                  className="w-full py-2.5 text-center rounded-lg bg-accent text-accent-foreground text-sm font-semibold flex items-center justify-center gap-2"
                  data-ocid="pricing.success_state"
                >
                  <Crown className="w-4 h-4" /> Active Premium Member
                </div>
              ) : (
                <Button
                  onClick={handleUpgrade}
                  disabled={upgradeMembership.isPending || !identity}
                  className="w-full gap-2"
                  data-ocid="pricing.primary_button"
                >
                  {upgradeMembership.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Upgrading...
                    </>
                  ) : (
                    <>
                      <Crown className="w-4 h-4" /> Upgrade to Premium
                    </>
                  )}
                </Button>
              )}

              {!identity && (
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Sign in to upgrade your membership
                </p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* FAQ / Note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center p-6 bg-card rounded-2xl border border-border shadow-card"
      >
        <h3 className="font-display text-xl text-teal-900 mb-2">
          Why HealthFab?
        </h3>
        <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
          We believe healthcare guidance shouldn't break the bank. HealthFab
          uses advanced AI to provide instant, reliable advice for ENT and
          physiotherapy concerns — making professional health knowledge
          accessible to everyone.
        </p>
      </motion.div>
    </main>
  );
}
