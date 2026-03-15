import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ClipboardList, Ear, PersonStanding } from "lucide-react";
import { motion } from "motion/react";
import { ConsultationCategory } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetConsultationHistory } from "../hooks/useQueries";

export default function HistoryPage() {
  const { identity } = useInternetIdentity();
  const { data: history, isLoading } = useGetConsultationHistory();

  if (!identity) {
    return (
      <main className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl teal-gradient flex items-center justify-center mx-auto mb-5">
            <ClipboardList className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display text-3xl text-teal-900 mb-3">
            Sign In Required
          </h1>
          <p className="text-muted-foreground">
            Please sign in to view your consultation history.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-display text-3xl md:text-4xl text-teal-900 mb-1">
            Consultation History
          </h1>
          <p className="text-muted-foreground">
            All your past consultations and advice
          </p>
        </div>
        <Link to="/consult">
          <Button
            size="sm"
            className="gap-2"
            data-ocid="history.primary_button"
          >
            New Consult <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </motion.div>

      {isLoading ? (
        <div className="space-y-4" data-ocid="history.loading_state">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="rounded-2xl border-border shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Skeleton className="w-10 h-10 rounded-xl" />
                  <div>
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-3/4" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : !history || history.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
          data-ocid="history.empty_state"
        >
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
            <ClipboardList className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-display text-2xl text-teal-900 mb-2">
            No Consultations Yet
          </h3>
          <p className="text-muted-foreground mb-6">
            Start your first consultation to get expert health guidance.
          </p>
          <Link to="/consult">
            <Button data-ocid="history.secondary_button">
              Start First Consultation
            </Button>
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-4" data-ocid="history.list">
          {history.map((item, idx) => (
            <motion.div
              key={`${item.category}-${idx}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.07 }}
              data-ocid={`history.item.${idx + 1}`}
            >
              <Card className="shadow-card hover:shadow-card-hover transition-shadow rounded-2xl border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        item.category === ConsultationCategory.ent
                          ? "bg-teal-100 text-teal-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {item.category === ConsultationCategory.ent ? (
                        <Ear className="w-5 h-5" />
                      ) : (
                        <PersonStanding className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge
                          variant={
                            item.category === ConsultationCategory.ent
                              ? "default"
                              : "secondary"
                          }
                          className="text-xs"
                        >
                          {item.category === ConsultationCategory.ent
                            ? "ENT"
                            : "Physiotherapy"}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          Consultation #{idx + 1}
                        </span>
                      </div>
                      <div className="mb-3">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                          Symptoms
                        </p>
                        <p className="text-sm text-foreground line-clamp-2">
                          {item.symptoms}
                        </p>
                      </div>
                      <div className="rounded-lg bg-primary/5 border border-primary/10 p-3">
                        <p className="text-xs font-medium text-primary uppercase tracking-wide mb-1">
                          Advice
                        </p>
                        <p className="text-sm text-foreground line-clamp-3">
                          {item.advice}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
