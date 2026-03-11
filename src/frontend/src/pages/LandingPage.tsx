import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Crown,
  Download,
  FileText,
  Layout,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../hooks/useAuth";

const features = [
  {
    icon: Sparkles,
    title: "Smart AI Generation",
    description:
      "Describe your experience and let our AI craft compelling, ATS-optimized bullet points and summaries.",
  },
  {
    icon: Layout,
    title: "Professional Templates",
    description:
      "Choose from Classic, Modern, and Minimal templates designed by hiring professionals.",
  },
  {
    icon: Download,
    title: "One-Click PDF Export",
    description:
      "Download your polished resume as a PDF, ready to submit to any job application instantly.",
  },
];

const freePlanFeatures = [
  "2 resumes per month",
  "3 professional templates",
  "PDF download",
  "Basic support",
];
const proPlanFeatures = [
  "Unlimited resumes",
  "3 professional templates",
  "PDF download",
  "Priority support",
  "Advanced AI suggestions",
];

const templates = [
  {
    name: "Classic",
    desc: "Traditional, timeless, trusted by recruiters",
    gradient: "from-zinc-900 to-zinc-800",
    accent: "bg-zinc-700",
  },
  {
    name: "Modern",
    desc: "Two-column design with bold structure",
    gradient: "from-stone-900 to-stone-800",
    accent: "bg-primary",
    hasGoldLine: true,
  },
  {
    name: "Minimal",
    desc: "Ultra-clean, typography-focused elegance",
    gradient: "from-neutral-900 to-neutral-800",
    accent: "bg-neutral-700",
  },
];

export function LandingPage() {
  const { isAuthenticated, login, isLoggingIn } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    } else {
      login();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ── Nav ── */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-gold">
              <FileText className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base tracking-tight text-foreground">
                ResumeAI
              </span>
              <span className="text-[10px] text-muted-foreground tracking-widest uppercase">
                by Arunava
              </span>
            </div>
          </div>
          <Button
            onClick={
              isAuthenticated ? () => navigate({ to: "/dashboard" }) : login
            }
            disabled={isLoggingIn}
            data-ocid="landing.login_button"
            className="gold-glow-btn bg-primary text-primary-foreground font-semibold hover:opacity-90"
          >
            {isLoggingIn
              ? "Signing in..."
              : isAuthenticated
                ? "Go to Dashboard"
                : "Sign In"}
          </Button>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="gradient-mesh pt-28 pb-36 px-6 relative overflow-hidden">
        {/* decorative ring */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, oklch(0.65 0.18 240 / 0.07) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-8 bg-primary text-primary-foreground border-0 px-5 py-1.5 text-xs font-semibold tracking-widest uppercase shadow-gold">
              <Sparkles className="w-3 h-3 mr-2" /> AI-Powered Resume Builder
            </Badge>
          </motion.div>

          <motion.h1
            className="font-serif text-6xl md:text-8xl font-bold text-foreground leading-[1.05] mb-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Land your <span className="text-gradient-gold">dream job</span>
            <br />
            <span className="text-foreground/80">with an</span>{" "}
            <span className="italic">AI-crafted</span>
            <br />
            resume.
          </motion.h1>

          <motion.p
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            ResumeAI transforms your experience into professionally crafted
            resumes in minutes. Stand out from the crowd with ATS-optimized
            content and stunning templates.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button
              size="lg"
              onClick={handleGetStarted}
              disabled={isLoggingIn}
              data-ocid="landing.cta_button"
              className="text-base px-10 gap-2.5 bg-primary text-primary-foreground font-semibold gold-glow-btn hover:opacity-90 h-12"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() =>
                document
                  .getElementById("templates")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-base px-10 h-12 border-primary/40 text-foreground hover:border-primary/70 hover:bg-primary/5"
            >
              See Templates
            </Button>
          </motion.div>

          {/* Social proof strip */}
          <motion.div
            className="mt-16 flex items-center justify-center gap-6 text-muted-foreground text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <span className="flex items-center gap-1.5">
              <span className="text-primary font-bold">10,000+</span> resumes
              created
            </span>
            <span className="w-px h-4 bg-border" />
            <span className="flex items-center gap-1.5">
              <span className="text-primary font-bold">94%</span> interview rate
            </span>
            <span className="w-px h-4 bg-border" />
            <span className="flex items-center gap-1.5">
              <span className="text-primary font-bold">3</span> expert templates
            </span>
          </motion.div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-28 px-6 bg-secondary/20" id="features">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">
              Why choose us
            </p>
            <h2 className="font-serif text-5xl font-bold mb-4">
              Everything you need
              <br />
              <span className="italic text-foreground/70">to get hired.</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Powerful tools designed to make resume creation effortless and
              effective.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-card rounded-2xl p-8 border border-border shadow-xs card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/15 transition-colors">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Templates ── */}
      <section className="py-28 px-6" id="templates">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">
              Templates
            </p>
            <h2 className="font-serif text-5xl font-bold mb-4">
              Choose your style.
            </h2>
            <p className="text-muted-foreground text-lg">
              Three distinct templates for every professional.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {templates.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group rounded-2xl border border-border overflow-hidden card-hover cursor-pointer"
                onClick={handleGetStarted}
              >
                <div
                  className={`h-52 bg-gradient-to-br ${t.gradient} flex items-center justify-center relative`}
                >
                  {t.hasGoldLine && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                  )}
                  {/* Resume mockup */}
                  <div className="w-28 h-36 bg-zinc-900/80 rounded-lg shadow-xl border border-white/10 p-3 space-y-1.5">
                    <div
                      className={`h-2.5 rounded-sm w-3/4 mx-auto ${t.accent}`}
                    />
                    <div className="h-1.5 bg-white/10 rounded-sm w-1/2 mx-auto" />
                    <div className="mt-2 space-y-1">
                      <div className="h-1 bg-white/10 rounded-sm" />
                      <div className="h-1 bg-white/10 rounded-sm w-5/6" />
                      <div className="h-1 bg-white/10 rounded-sm w-4/6" />
                    </div>
                    <div className="mt-2 space-y-1">
                      <div className="h-1 bg-primary/40 rounded-sm w-1/3" />
                      <div className="h-1 bg-white/10 rounded-sm" />
                      <div className="h-1 bg-white/10 rounded-sm w-5/6" />
                    </div>
                  </div>
                </div>
                <div className="p-5 bg-card border-t border-border/50">
                  <h3 className="font-display font-semibold text-lg mb-1">
                    {t.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="py-28 px-6 bg-secondary/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary text-xs font-semibold tracking-widest uppercase mb-3">
              Pricing
            </p>
            <h2 className="font-serif text-5xl font-bold mb-4">
              Simple, transparent pricing.
            </h2>
            <p className="text-muted-foreground text-lg">
              Start free. Upgrade when you&apos;re ready.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Free */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl border border-border p-8 card-hover"
            >
              <div className="mb-8">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                  Free
                </p>
                <div className="flex items-end gap-1">
                  <span className="font-serif text-5xl font-bold">$0</span>
                  <span className="text-muted-foreground mb-2">/month</span>
                </div>
              </div>
              <ul className="space-y-3.5 mb-8">
                {freePlanFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <div className="w-4 h-4 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-primary" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant="outline"
                className="w-full h-11 border-border hover:border-primary/50 hover:bg-primary/5"
                onClick={handleGetStarted}
                disabled={isLoggingIn}
                data-ocid="landing.free_cta_button"
              >
                Get Started
              </Button>
            </motion.div>

            {/* Pro */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-2xl border border-primary/40 p-8 relative overflow-hidden card-hover"
              style={{ boxShadow: "0 0 48px oklch(0.65 0.18 240 / 0.1)" }}
            >
              {/* blue shimmer border top */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.65 0.18 240), transparent)",
                }}
              />
              <div className="absolute top-4 right-4">
                <Badge className="bg-primary text-primary-foreground border-0 text-[10px] font-bold tracking-widest uppercase px-3 shadow-gold">
                  <Crown className="w-2.5 h-2.5 mr-1" /> Most Popular
                </Badge>
              </div>
              <div className="mb-8">
                <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">
                  Pro
                </p>
                <div className="flex items-end gap-1">
                  <span className="font-serif text-5xl font-bold text-gradient-gold">
                    $9
                  </span>
                  <span className="text-muted-foreground mb-2">/month</span>
                </div>
              </div>
              <ul className="space-y-3.5 mb-8">
                {proPlanFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <div className="w-4 h-4 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-primary" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full h-11 bg-primary text-primary-foreground font-semibold gold-glow-btn hover:opacity-90"
                onClick={handleGetStarted}
                disabled={isLoggingIn}
                data-ocid="landing.pro_upgrade_button"
              >
                <Zap className="w-4 h-4 mr-2" />
                Get Pro Access
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border/50 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
              <FileText className="w-3.5 h-3.5 text-primary" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-sm text-foreground">
                ResumeAI
              </span>
              <span className="text-[9px] text-muted-foreground tracking-widest uppercase">
                by Arunava
              </span>
            </div>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} ResumeAI by Arunava. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
