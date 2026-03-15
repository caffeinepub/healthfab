import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Ear,
  PersonStanding,
  Shield,
  Star,
  Stethoscope,
} from "lucide-react";
import type { Variants } from "motion/react";
import { motion } from "motion/react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const trustItems = [
  {
    icon: <CheckCircle2 className="w-4 h-4 text-primary" />,
    text: "No long waits",
  },
  {
    icon: <Shield className="w-4 h-4 text-primary" />,
    text: "Private & secure",
  },
  {
    icon: <Clock className="w-4 h-4 text-primary" />,
    text: "Instant response",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    text: "HealthFab gave me clear guidance about my recurring ear pain. The advice was spot on and saved me a costly hospital visit.",
    condition: "ENT - Ear Pain",
  },
  {
    name: "Rahul Menon",
    text: "My lower back issues had me worried for months. The physiotherapy guidance from HealthFab helped me understand my condition and start recovery.",
    condition: "Physiotherapy - Back Pain",
  },
  {
    name: "Ananya Patel",
    text: "Affordable and quick. The Premium plan is worth every rupee for someone like me who needs regular check-ins for chronic sinusitis.",
    condition: "ENT - Sinusitis",
  },
];

export default function LandingPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="teal-gradient absolute inset-0 opacity-[0.07] pointer-events-none" />
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial="hidden"
                animate="visible"
                custom={0}
                variants={fadeUp}
              >
                <Badge className="mb-4 bg-accent text-accent-foreground border-0 text-xs font-medium px-3 py-1">
                  🌟 First 2 Consultations at Low Cost
                </Badge>
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="visible"
                custom={1}
                variants={fadeUp}
                className="font-display text-4xl md:text-5xl lg:text-6xl text-teal-900 leading-tight mb-6"
              >
                Healthcare Guidance,{" "}
                <span className="text-primary">Made Affordable</span>
              </motion.h1>

              <motion.p
                initial="hidden"
                animate="visible"
                custom={2}
                variants={fadeUp}
                className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg"
              >
                Describe your ENT or physiotherapy symptoms and receive expert
                guidance instantly. Professional advice without the premium
                price tag.
              </motion.p>

              <motion.div
                initial="hidden"
                animate="visible"
                custom={3}
                variants={fadeUp}
                className="flex flex-wrap gap-3"
              >
                <Link to="/consult">
                  <Button
                    size="lg"
                    className="gap-2"
                    data-ocid="hero.primary_button"
                  >
                    Start Consultation <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button
                    size="lg"
                    variant="outline"
                    data-ocid="hero.secondary_button"
                  >
                    View Pricing
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                custom={4}
                variants={fadeUp}
                className="flex items-center gap-6 mt-8 pt-8 border-t border-border"
              >
                {trustItems.map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-1.5 text-sm text-muted-foreground"
                  >
                    {item.icon}
                    <span>{item.text}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
                <img
                  src="/assets/generated/hero-healthcare.dim_800x400.png"
                  alt="Healthcare guidance"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-card/95 backdrop-blur rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full teal-gradient flex items-center justify-center flex-shrink-0">
                      <Stethoscope className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Instant Expert Advice
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ENT & Physiotherapy support
                      </p>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-3 h-3 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20 bg-card" id="services">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge className="mb-3 bg-accent text-accent-foreground border-0">
              Our Services
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl text-teal-900 mb-4">
              Specialized Health Guidance
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Expert advice for your most common health concerns, available when
              you need it.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                icon: <Ear className="w-8 h-8 text-primary" />,
                title: "ENT Consultation",
                description:
                  "Get guidance for ear infections, hearing issues, nasal congestion, throat pain, sinusitis, and more. Describe your symptoms and receive actionable advice.",
                tags: [
                  "Ear Pain",
                  "Hearing Loss",
                  "Sinusitis",
                  "Throat Issues",
                ],
                link: "/consult",
                index: 1,
              },
              {
                icon: <PersonStanding className="w-8 h-8 text-primary" />,
                title: "Physiotherapy Guidance",
                description:
                  "From back pain to sports injuries and mobility issues, receive physiotherapy recommendations and exercise plans tailored to your condition.",
                tags: [
                  "Back Pain",
                  "Joint Issues",
                  "Sports Injury",
                  "Mobility",
                ],
                link: "/consult",
                index: 2,
              },
            ].map((service) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: service.index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Card
                  className="h-full border-border shadow-card hover:shadow-card-hover transition-shadow rounded-2xl"
                  data-ocid={`services.item.${service.index}`}
                >
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-5">
                      {service.icon}
                    </div>
                    <h3 className="font-display text-2xl text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-5">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Link to={service.link}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        data-ocid={`services.primary_button.${service.index}`}
                      >
                        Get Guidance <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-16 md:py-20" id="pricing-preview">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="teal-gradient rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5 translate-y-24 -translate-x-24" />
            <div className="relative">
              <Badge className="mb-4 bg-white/20 text-white border-0">
                Simple Pricing
              </Badge>
              <h2 className="font-display text-3xl md:text-4xl mb-4">
                Start for Free, Upgrade Anytime
              </h2>
              <p className="text-teal-100 max-w-xl mx-auto mb-8 text-lg">
                Your first 2 consultations are available at very low cost.
                Upgrade to Premium for unlimited access and regular follow-ups.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/pricing">
                  <Button
                    size="lg"
                    className="bg-white text-teal-800 hover:bg-teal-50"
                    data-ocid="pricing_preview.primary_button"
                  >
                    See All Plans
                  </Button>
                </Link>
                <Link to="/consult">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/40 text-white hover:bg-white/10 hover:text-white"
                    data-ocid="pricing_preview.secondary_button"
                  >
                    Start Consulting
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-3xl text-teal-900 mb-3">
              Trusted by Patients
            </h2>
            <p className="text-muted-foreground">
              Real stories from HealthFab users
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                data-ocid={`testimonials.item.${idx + 1}`}
              >
                <Card className="h-full shadow-card rounded-2xl border-border">
                  <CardContent className="p-6">
                    <div className="flex gap-0.5 mb-4">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <p className="text-foreground leading-relaxed mb-5 text-sm">
                      "{t.text}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full teal-gradient flex items-center justify-center text-white text-sm font-semibold">
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {t.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t.condition}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
