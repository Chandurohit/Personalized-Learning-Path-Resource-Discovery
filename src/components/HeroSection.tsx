import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, BookOpen, Target, Zap, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-learning.jpg";
import UserMenu from "./UserMenu";
import { useAuth } from "@/contexts/AuthContext";

const HeroSection = () => {
  const { user } = useAuth();

  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6">
        <div className="flex items-center space-x-2">
          <BookOpen className="h-8 w-8 text-white" />
          <span className="text-xl font-bold text-white">
            EduPath AI
          </span>
        </div>
        <UserMenu />
      </nav>
      
      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 rounded-full p-4 shadow-ai">
              <Brain className="w-12 h-12" />
            </div>
          </div>
          
          <h1 className="text-6xl font-bold mb-6 leading-tight">
            Personalized Learning 
            <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Powered by AI
            </span>
          </h1>
          
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Discover your optimal learning path with AI-driven resource recommendations, 
            personalized study plans, and intelligent progress tracking.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            {user ? (
              <Button 
                size="lg" 
                variant="secondary" 
                className="text-lg px-8 py-3 group"
                onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Continue Learning
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            ) : (
              <Button 
                size="lg" 
                variant="secondary" 
                className="text-lg px-8 py-3 group"
                onClick={() => window.location.href = '/auth'}
              >
                Start Learning Journey
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            )}
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-3 border-white/20 text-white hover:bg-white/10"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Demo
            </Button>
          </div>
        </div>
        
        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto" id="features">
          {[
            {
              icon: BookOpen,
              title: "Smart Resource Discovery",
              description: "AI-powered semantic search through your university's learning materials"
            },
            {
              icon: Target,
              title: "Personalized Paths",
              description: "Custom learning journeys based on your goals and performance"
            },
            {
              icon: Zap,
              title: "Intelligent Recommendations",
              description: "Get exactly what you need to learn next, when you need it"
            }
          ].map((feature, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 p-6 text-center text-primary-foreground hover:bg-white/15 transition-all duration-300">
              <feature.icon className="w-8 h-8 mx-auto mb-4 text-yellow-300" />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-primary-foreground/80 text-sm">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;