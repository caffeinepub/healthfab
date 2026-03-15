import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Principal } from "@icp-sdk/core/principal";
import {
  Ear,
  Loader2,
  PersonStanding,
  Search,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ConsultationCategory, UserRole } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAssignCallerUserRole,
  useGetAllConsultationsForUser,
  useIsCallerAdmin,
} from "../hooks/useQueries";

export default function AdminPage() {
  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const assignRole = useAssignCallerUserRole();

  const [principalInput, setPrincipalInput] = useState("");
  const [searchPrincipal, setSearchPrincipal] = useState<Principal | null>(
    null,
  );
  const [roleInput, setRoleInput] = useState<UserRole>(UserRole.user);
  const [roleTargetPrincipal, setRoleTargetPrincipal] = useState("");

  const { data: consultations, isLoading: consLoading } =
    useGetAllConsultationsForUser(searchPrincipal);

  if (!identity) {
    return (
      <main className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl teal-gradient flex items-center justify-center mx-auto mb-5">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display text-3xl text-teal-900 mb-3">
            Sign In Required
          </h1>
          <p className="text-muted-foreground">
            Please sign in to access the admin panel.
          </p>
        </div>
      </main>
    );
  }

  if (adminLoading) {
    return (
      <main
        className="container mx-auto px-4 py-16 text-center"
        data-ocid="admin.loading_state"
      >
        <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto" data-ocid="admin.error_state">
          <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-5">
            <ShieldCheck className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="font-display text-3xl text-teal-900 mb-3">
            Access Denied
          </h1>
          <p className="text-muted-foreground">
            You do not have administrator privileges.
          </p>
        </div>
      </main>
    );
  }

  const handleSearch = () => {
    try {
      const principal = Principal.fromText(principalInput.trim());
      setSearchPrincipal(principal);
    } catch {
      toast.error("Invalid Principal ID format.");
    }
  };

  const handleAssignRole = async () => {
    try {
      const principal = Principal.fromText(roleTargetPrincipal.trim());
      await assignRole.mutateAsync({ user: principal, role: roleInput });
      toast.success(`Role '${roleInput}' assigned successfully.`);
    } catch {
      toast.error("Failed to assign role. Check the Principal ID.");
    }
  };

  return (
    <main className="container mx-auto px-4 py-10 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <ShieldCheck className="w-6 h-6 text-primary" />
          <h1 className="font-display text-3xl md:text-4xl text-teal-900">
            Admin Panel
          </h1>
        </div>
        <p className="text-muted-foreground">
          Manage users and view consultations
        </p>
      </motion.div>

      <div className="space-y-6">
        <Card className="shadow-card rounded-2xl border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-primary" />
              <CardTitle className="font-display text-lg">
                User Consultations
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 mb-5">
              <Input
                placeholder="Enter user Principal ID..."
                value={principalInput}
                onChange={(e) => setPrincipalInput(e.target.value)}
                className="flex-1"
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                data-ocid="admin.search_input"
              />
              <Button
                onClick={handleSearch}
                className="gap-2 shrink-0"
                data-ocid="admin.primary_button"
              >
                <Search className="w-4 h-4" /> Search
              </Button>
            </div>

            {consLoading && (
              <div className="space-y-3" data-ocid="admin.loading_state">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-20 rounded-xl" />
                ))}
              </div>
            )}

            {!consLoading &&
              consultations &&
              consultations.length === 0 &&
              searchPrincipal && (
                <p
                  className="text-center text-muted-foreground py-6 text-sm"
                  data-ocid="admin.empty_state"
                >
                  No consultations found for this user.
                </p>
              )}

            {!consLoading && consultations && consultations.length > 0 && (
              <div className="space-y-3">
                {consultations.map((item, idx) => (
                  <div
                    key={`${item.category}-${idx}`}
                    className="rounded-xl border border-border p-4"
                    data-ocid={`admin.item.${idx + 1}`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                          item.category === ConsultationCategory.ent
                            ? "bg-teal-100"
                            : "bg-blue-100"
                        }`}
                      >
                        {item.category === ConsultationCategory.ent ? (
                          <Ear className="w-3.5 h-3.5 text-teal-700" />
                        ) : (
                          <PersonStanding className="w-3.5 h-3.5 text-blue-700" />
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.category === ConsultationCategory.ent
                          ? "ENT"
                          : "Physiotherapy"}
                      </Badge>
                      <span className="text-xs text-muted-foreground ml-auto">
                        #{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">
                      <strong>Symptoms:</strong> {item.symptoms}
                    </p>
                    <p className="text-xs text-foreground">
                      <strong>Advice:</strong> {item.advice}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-card rounded-2xl border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <UserCog className="w-4 h-4 text-primary" />
              <CardTitle className="font-display text-lg">
                Assign User Role
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Principal ID</Label>
                <Input
                  placeholder="Enter user Principal ID..."
                  value={roleTargetPrincipal}
                  onChange={(e) => setRoleTargetPrincipal(e.target.value)}
                  data-ocid="admin.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Role</Label>
                <Select
                  value={roleInput}
                  onValueChange={(v) => setRoleInput(v as UserRole)}
                >
                  <SelectTrigger data-ocid="admin.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={UserRole.admin}>Admin</SelectItem>
                    <SelectItem value={UserRole.user}>User</SelectItem>
                    <SelectItem value={UserRole.guest}>Guest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleAssignRole}
                disabled={!roleTargetPrincipal.trim() || assignRole.isPending}
                className="w-full gap-2"
                data-ocid="admin.submit_button"
              >
                {assignRole.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Assigning...
                  </>
                ) : (
                  <>Assign Role</>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
