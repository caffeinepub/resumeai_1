import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Loader2, Star, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useGetCurrentPlan, useUpgradeToPro } from "../hooks/useQueries";

const FREE_FEATURES = [
  "2 resumes per month",
  "3 professional templates",
  "PDF download",
  "Basic support",
];

const PRO_FEATURES = [
  "Unlimited resumes",
  "3 professional templates",
  "PDF download",
  "Priority support",
  "Advanced AI suggestions",
  "Resume analytics",
];

export function UpgradePage() {
  const { data: plan, isLoading } = useGetCurrentPlan();
  const upgradeToPro = useUpgradeToPro();
  const [upgraded, setUpgraded] = useState(false);

  const isPro = plan?.planName?.toLowerCase().includes("pro") || upgraded;

  const handleUpgrade = async () => {
    try {
      await upgradeToPro.mutateAsync();
      setUpgraded(true);
      toast.success("Welcome to Pro! You now have unlimited resumes.");
    } catch {
      toast.error("Failed to upgrade. Please try again.");
    }
  };

  return (
    <Layout>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold mb-3">
            Upgrade your plan
          </h1>
          <p className="text-muted-foreground text-lg">
            Get unlimited resumes and priority support with Pro.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Free */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="mb-6">
                <Badge variant="secondary" className="mb-3">
                  Current Plan
                </Badge>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Free
                </p>
                <div className="flex items-end gap-1">
                  <span className="font-display text-5xl font-bold">$0</span>
                  <span className="text-muted-foreground mb-2">/month</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {FREE_FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full" disabled>
                Current Plan
              </Button>
            </div>

            {/* Pro */}
            <div className="bg-primary rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16" />
              <div className="relative">
                <div className="mb-6">
                  {isPro ? (
                    <Badge className="bg-white/20 text-white border-white/30 mb-3">
                      Active
                    </Badge>
                  ) : (
                    <Badge className="bg-white/20 text-white border-white/30 mb-3">
                      <Star className="w-3 h-3 mr-1" /> Recommended
                    </Badge>
                  )}
                  <p className="text-sm font-medium text-primary-foreground/70 uppercase tracking-wide mb-2">
                    Pro
                  </p>
                  <div className="flex items-end gap-1">
                    <span className="font-display text-5xl font-bold text-primary-foreground">
                      $9
                    </span>
                    <span className="text-primary-foreground/70 mb-2">
                      /month
                    </span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {PRO_FEATURES.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-sm text-primary-foreground"
                    >
                      <Check className="w-4 h-4 text-primary-foreground/70 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                {isPro ? (
                  <div
                    className="bg-white/20 rounded-xl p-4 text-center"
                    data-ocid="upgrade.success_state"
                  >
                    <Check className="w-6 h-6 text-white mx-auto mb-2" />
                    <p className="text-white font-semibold">You're on Pro!</p>
                    <p className="text-primary-foreground/70 text-sm mt-1">
                      Enjoy unlimited resumes.
                    </p>
                  </div>
                ) : (
                  <Button
                    className="w-full bg-white text-primary hover:bg-white/90"
                    onClick={handleUpgrade}
                    disabled={upgradeToPro.isPending}
                    data-ocid="upgrade.pro_button"
                  >
                    {upgradeToPro.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                        Upgrading...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 mr-2" /> Upgrade to Pro —
                        $9/month
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
