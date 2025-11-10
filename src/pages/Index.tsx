import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import LearningDashboard from "@/components/LearningDashboard";
import ResourceDiscovery from "@/components/ResourceDiscovery";
import AIChat from "@/components/AIChat";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProfile } from "@/hooks/useUserProfile";

const Index = () => {
  const { user } = useAuth();
  const { profile, isLoading } = useUserProfile();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && !isLoading && profile && !profile.onboarding_completed) {
      navigate('/onboarding');
    }
  }, [user, profile, isLoading, navigate]);

  return (
    <main className="min-h-screen">
      <HeroSection />
      <LearningDashboard />
      <ResourceDiscovery />
      <AIChat />
    </main>
  );
};

export default Index;