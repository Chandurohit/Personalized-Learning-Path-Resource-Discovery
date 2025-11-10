import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Save } from "lucide-react";
import HeroSection from "@/components/HeroSection";

const Profile = () => {
  const { user } = useAuth();
  const { profile, updateProfile, isUpdating } = useUserProfile();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name || "");
      setAvatarUrl(profile.avatar_url || "");
    }
  }, [profile]);

  const handleSave = () => {
    updateProfile(
      {
        display_name: displayName,
        avatar_url: avatarUrl,
      },
      {
        onSuccess: () => {
          toast({
            title: "Profile Updated",
            description: "Your profile has been saved successfully.",
          });
        },
        onError: (error) => {
          toast({
            title: "Error",
            description: error.message,
            variant: "destructive",
          });
        },
      }
    );
  };

  if (!user) {
    return (
      <div className="min-h-screen">
        <HeroSection />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary-soft/20">
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Profile Settings</CardTitle>
              <CardDescription>
                Manage your account information and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={user.email || ""}
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Enter your display name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="avatarUrl">Avatar URL</Label>
                <Input
                  id="avatarUrl"
                  type="text"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="Enter avatar image URL"
                />
              </div>

              {profile && (
                <div className="space-y-4 pt-4 border-t">
                  <h3 className="font-semibold">Learning Preferences</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label className="text-muted-foreground">Stream</Label>
                      <p className="font-medium">{profile.stream || "Not set"}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Study Hours/Day</Label>
                      <p className="font-medium">{profile.study_hours_per_day || "Not set"}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Preferred Study Time</Label>
                      <p className="font-medium">{profile.preferred_study_time || "Not set"}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Learning Style</Label>
                      <p className="font-medium">{profile.learning_style || "Not set"}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Subjects</Label>
                    <p className="font-medium">
                      {profile.subjects?.join(", ") || "Not set"}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => navigate("/onboarding")}
                    size="sm"
                  >
                    Update Learning Preferences
                  </Button>
                </div>
              )}

              <Button
                onClick={handleSave}
                disabled={isUpdating}
                className="w-full"
              >
                <Save className="w-4 h-4 mr-2" />
                {isUpdating ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
