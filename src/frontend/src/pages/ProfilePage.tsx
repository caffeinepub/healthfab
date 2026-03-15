import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@tanstack/react-router";
import { Crown, Edit2, Loader2, Save, User, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { MembershipStatus } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetCallerUserProfile,
  useSaveCallerUserProfile,
} from "../hooks/useQueries";

export default function ProfilePage() {
  const { identity } = useInternetIdentity();
  const { data: profile, isLoading } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();

  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    if (profile?.name) setEditName(profile.name);
  }, [profile?.name]);

  if (!identity) {
    return (
      <main className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl teal-gradient flex items-center justify-center mx-auto mb-5">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display text-3xl text-teal-900 mb-3">
            Sign In Required
          </h1>
          <p className="text-muted-foreground">
            Please sign in to view your profile.
          </p>
        </div>
      </main>
    );
  }

  const isPremium = profile?.membershipStatus === MembershipStatus.premium;
  const consultCount = Number(profile?.consultationsCount ?? 0);

  const handleSave = async () => {
    if (!profile || !editName.trim()) return;
    try {
      await saveProfile.mutateAsync({
        ...profile,
        name: editName.trim(),
      });
      setEditing(false);
      toast.success("Profile updated!");
    } catch {
      toast.error("Failed to update profile.");
    }
  };

  return (
    <main className="container mx-auto px-4 py-10 max-w-2xl">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-3xl md:text-4xl text-teal-900 mb-8"
      >
        My Profile
      </motion.h1>

      {isLoading ? (
        <div
          className="flex items-center justify-center py-16"
          data-ocid="profile.loading_state"
        >
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="space-y-5">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="shadow-card rounded-2xl border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-display text-xl">
                    Account Details
                  </CardTitle>
                  {!editing ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditing(true)}
                      className="gap-2"
                      data-ocid="profile.edit_button"
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Edit
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditing(false);
                          setEditName(profile?.name ?? "");
                        }}
                        data-ocid="profile.cancel_button"
                      >
                        <X className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSave}
                        disabled={saveProfile.isPending}
                        className="gap-2"
                        data-ocid="profile.save_button"
                      >
                        {saveProfile.isPending ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Save className="w-3.5 h-3.5" />
                        )}
                        Save
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Avatar + Name */}
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl teal-gradient flex items-center justify-center text-white font-display text-2xl flex-shrink-0">
                    {profile?.name?.[0]?.toUpperCase() ?? (
                      <User className="w-7 h-7" />
                    )}
                  </div>
                  <div className="flex-1">
                    {editing ? (
                      <div className="space-y-1">
                        <Label
                          htmlFor="profile-name"
                          className="text-xs text-muted-foreground"
                        >
                          Full Name
                        </Label>
                        <Input
                          id="profile-name"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="max-w-xs"
                          data-ocid="profile.input"
                        />
                      </div>
                    ) : (
                      <>
                        <p className="font-semibold text-lg text-foreground">
                          {profile?.name ?? "—"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          HealthFab Member
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="rounded-xl bg-muted p-4">
                    <p className="text-xs text-muted-foreground mb-1">
                      Membership
                    </p>
                    <div className="flex items-center gap-2">
                      {isPremium ? (
                        <>
                          <Crown className="w-4 h-4 text-amber-500" />
                          <span className="font-semibold text-foreground">
                            Premium
                          </span>
                        </>
                      ) : (
                        <span className="font-semibold text-foreground">
                          Free Plan
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="rounded-xl bg-muted p-4">
                    <p className="text-xs text-muted-foreground mb-1">
                      Consultations
                    </p>
                    <p className="font-semibold text-foreground">
                      {consultCount} completed
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Membership Status */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="shadow-card rounded-2xl border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${isPremium ? "bg-amber-100" : "bg-muted"}`}
                    >
                      <Crown
                        className={`w-5 h-5 ${isPremium ? "text-amber-600" : "text-muted-foreground"}`}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {isPremium ? "Premium Member" : "Free Plan"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {isPremium
                          ? "Unlimited consultations active"
                          : `${Math.max(0, 2 - consultCount)} consultations remaining`}
                      </p>
                    </div>
                  </div>
                  {isPremium ? (
                    <Badge
                      className="bg-amber-100 text-amber-700 border-amber-200"
                      data-ocid="profile.card"
                    >
                      Active
                    </Badge>
                  ) : (
                    <Link to="/pricing">
                      <Button
                        size="sm"
                        className="gap-1.5"
                        data-ocid="profile.primary_button"
                      >
                        <Crown className="w-3.5 h-3.5" /> Upgrade
                      </Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      )}
    </main>
  );
}
