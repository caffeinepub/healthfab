import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Crown,
  Ear,
  Loader2,
  PersonStanding,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  type Consultation,
  ConsultationCategory,
  MembershipStatus,
} from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetCallerUserProfile,
  useSubmitConsultation,
} from "../hooks/useQueries";

export default function ConsultPage() {
  const { identity } = useInternetIdentity();
  const { data: profile, isLoading: profileLoading } =
    useGetCallerUserProfile();
  const submitConsultation = useSubmitConsultation();

  const [step, setStep] = useState<1 | 2>(1);
  const [category, setCategory] = useState<ConsultationCategory | null>(null);
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<Consultation | null>(null);

  if (!identity) {
    return (
      <main className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl teal-gradient flex items-center justify-center mx-auto mb-5">
            <Ear className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display text-3xl text-teal-900 mb-3">
            Sign In Required
          </h1>
          <p className="text-muted-foreground mb-6">
            Please sign in to access healthcare consultations.
          </p>
        </div>
      </main>
    );
  }

  const consultCount = Number(profile?.consultationsCount ?? 0);
  const isPremium = profile?.membershipStatus === MembershipStatus.premium;
  const isFreeLimitReached = !isPremium && consultCount >= 2;

  if (!profileLoading && isFreeLimitReached) {
    return (
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-lg mx-auto text-center" data-ocid="consult.panel">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-5">
            <Crown className="w-8 h-8 text-amber-600" />
          </div>
          <h1 className="font-display text-3xl text-teal-900 mb-3">
            Free Consultations Used
          </h1>
          <p className="text-muted-foreground mb-8">
            You've used your 2 free consultations. Upgrade to Premium for
            unlimited access.
          </p>
          <Link to="/pricing">
            <Button
              size="lg"
              className="gap-2"
              data-ocid="consult.primary_button"
            >
              <Crown className="w-4 h-4" /> Upgrade to Premium
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  const handleSubmit = async () => {
    if (!category || !symptoms.trim()) return;
    try {
      const consultation = await submitConsultation.mutateAsync({
        category,
        symptoms: symptoms.trim(),
      });
      setResult(consultation);
      toast.success("Consultation submitted successfully!");
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
  };

  const handleReset = () => {
    setStep(1);
    setCategory(null);
    setSymptoms("");
    setResult(null);
  };

  return (
    <main className="container mx-auto px-4 py-10 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl md:text-4xl text-teal-900 mb-2">
          Get Consultation
        </h1>
        <p className="text-muted-foreground">
          {isPremium
            ? "Premium member — unlimited consultations"
            : `${consultCount}/2 free consultations used`}
        </p>
        {!isPremium && (
          <div className="mt-2 bg-accent rounded-lg px-4 py-2 text-sm text-accent-foreground inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            {2 - consultCount} free consultation
            {2 - consultCount !== 1 ? "s" : ""} remaining
          </div>
        )}
      </motion.div>

      {/* Step indicators */}
      <div className="flex items-center gap-3 mb-8">
        {[1, 2].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                step >= s
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {s}
            </div>
            <span
              className={`text-sm font-medium ${step >= s ? "text-foreground" : "text-muted-foreground"}`}
            >
              {s === 1 ? "Choose Category" : "Describe Symptoms"}
            </span>
            {s < 2 && <ArrowRight className="w-4 h-4 text-muted-foreground" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card
              className="shadow-card-hover rounded-2xl border-border"
              data-ocid="consult.panel"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl teal-gradient flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl text-teal-900">
                      Your Consultation Advice
                    </CardTitle>
                    <Badge variant="secondary" className="text-xs mt-1">
                      {result.category === ConsultationCategory.ent
                        ? "ENT"
                        : "Physiotherapy"}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-accent/50 rounded-xl p-5 mb-5">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                    Your Symptoms
                  </h4>
                  <p className="text-sm text-foreground">{result.symptoms}</p>
                </div>
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
                  <h4 className="text-xs font-semibold text-primary uppercase tracking-wide mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Medical Advice
                  </h4>
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                    {result.advice}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-border text-xs text-muted-foreground">
                  ⚠ This is general guidance. For serious conditions, please
                  consult a licensed physician.
                </div>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="mt-5 w-full"
                  data-ocid="consult.secondary_button"
                >
                  Start New Consultation
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : step === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Select your concern area
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  cat: ConsultationCategory.ent,
                  icon: <Ear className="w-10 h-10 text-primary" />,
                  title: "ENT",
                  sub: "Ear, Nose & Throat",
                  desc: "Ear pain, hearing loss, sinusitis, nasal issues, throat problems",
                  ocid: "consult.item.1",
                },
                {
                  cat: ConsultationCategory.physiotherapy,
                  icon: <PersonStanding className="w-10 h-10 text-primary" />,
                  title: "Physiotherapy",
                  sub: "Movement & Rehabilitation",
                  desc: "Back pain, joint issues, sports injuries, posture problems",
                  ocid: "consult.item.2",
                },
              ].map((item) => (
                <motion.button
                  key={item.cat}
                  type="button"
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setCategory(item.cat);
                    setStep(2);
                  }}
                  className={`text-left p-6 rounded-2xl border-2 transition-all ${
                    category === item.cat
                      ? "border-primary bg-accent"
                      : "border-border bg-card hover:border-primary/50 hover:bg-accent/40"
                  }`}
                  data-ocid={item.ocid}
                >
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="font-display text-xl text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-primary font-medium mb-2">
                    {item.sub}
                  </p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="consult.secondary_button"
              >
                ← Back
              </button>
              <Badge className="bg-accent text-accent-foreground border-0">
                {category === ConsultationCategory.ent
                  ? "ENT"
                  : "Physiotherapy"}
              </Badge>
            </div>

            <Card className="shadow-card rounded-2xl border-border">
              <CardContent className="p-6">
                <Label
                  htmlFor="symptoms-textarea"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Describe your symptoms in detail
                </Label>
                <p className="text-xs text-muted-foreground mb-4">
                  Include when the symptoms started, their severity, and any
                  relevant history.
                </p>
                <Textarea
                  id="symptoms-textarea"
                  placeholder={`e.g. I have been experiencing ${
                    category === ConsultationCategory.ent
                      ? "a sharp pain in my right ear for the past 3 days, along with mild hearing loss and some discharge"
                      : "lower back pain for 2 weeks that worsens when I sit for long periods, started after heavy lifting"
                  }...`}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="min-h-[160px] resize-none mb-5"
                  data-ocid="consult.textarea"
                />
                <Button
                  onClick={handleSubmit}
                  disabled={!symptoms.trim() || submitConsultation.isPending}
                  className="w-full gap-2"
                  data-ocid="consult.submit_button"
                >
                  {submitConsultation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Getting
                      Advice...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" /> Get Health Advice
                    </>
                  )}
                </Button>
                {submitConsultation.isError && (
                  <p
                    className="text-destructive text-sm mt-3 text-center"
                    data-ocid="consult.error_state"
                  >
                    Failed to submit. Please try again.
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
