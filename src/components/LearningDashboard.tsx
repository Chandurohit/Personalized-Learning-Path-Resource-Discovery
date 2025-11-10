import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, Award, TrendingUp, PlayCircle, FileText, Video, Trophy, Zap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProfile } from "@/hooks/useUserProfile";

const LearningDashboard = () => {
  const { user } = useAuth();
  const { profile } = useUserProfile();
  const learningPaths = [
    {
      id: 1,
      title: "Machine Learning Fundamentals",
      progress: 75,
      timeRemaining: "2 weeks",
      currentStep: "Neural Networks Introduction",
      totalSteps: 12,
      completedSteps: 9,
      resources: [
        { type: "video", title: "Backpropagation Explained", duration: "15 min" },
        { type: "reading", title: "Chapter 4: Deep Learning", pages: 28 },
        { type: "practice", title: "Neural Network Implementation", exercises: 5 }
      ]
    },
    {
      id: 2,
      title: "Data Structures & Algorithms",
      progress: 45,
      timeRemaining: "3 weeks",
      currentStep: "Binary Trees",
      totalSteps: 15,
      completedSteps: 7,
      resources: [
        { type: "video", title: "Tree Traversal Methods", duration: "20 min" },
        { type: "reading", title: "Binary Search Trees", pages: 15 },
        { type: "practice", title: "Tree Implementation Lab", exercises: 8 }
      ]
    }
  ];

  const recentActivity = [
    { action: "Completed", resource: "Linear Regression Quiz", score: 92, time: "2 hours ago" },
    { action: "Watched", resource: "Gradient Descent Video", time: "5 hours ago" },
    { action: "Read", resource: "Chapter 3: Optimization", time: "1 day ago" }
  ];

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="w-4 h-4" />;
      case "reading": return <FileText className="w-4 h-4" />;
      case "practice": return <PlayCircle className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-background to-primary-soft/20" id="dashboard">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            {profile?.display_name ? `${profile.display_name}'s` : 'Your'} Learning Dashboard
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {profile?.stream && profile?.subjects ? (
              `Studying ${profile.stream} - ${profile.subjects.join(', ')}`
            ) : (
              'Track your progress, discover resources, and follow your personalized learning paths'
            )}
          </p>
        </div>

        {/* Dashboard Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Stats Overview */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Hours Learned</p>
                    <p className="text-2xl font-bold text-primary">42.5</p>
                  </div>
                  <Clock className="h-8 w-8 text-primary/60" />
                </div>
              </Card>
              
              <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Courses Completed</p>
                    <p className="text-2xl font-bold text-secondary">8</p>
                  </div>
                  <Trophy className="h-8 w-8 text-secondary/60" />
                </div>
              </Card>
              
              <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Current Streak</p>
                    <p className="text-2xl font-bold text-accent">12 days</p>
                  </div>
                  <Zap className="h-8 w-8 text-accent/60" />
                </div>
              </Card>
            </div>
          {/* Learning Paths */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Active Learning Paths</h3>
            {user ? (
              learningPaths.map((path) => (
                <Card key={path.id} className="bg-gradient-card shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{path.title}</CardTitle>
                        <CardDescription>
                          Step {path.completedSteps + 1} of {path.totalSteps}: {path.currentStep}
                        </CardDescription>
                      </div>
                      <Badge variant="secondary">{path.timeRemaining}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{path.progress}%</span>
                      </div>
                      <Progress value={path.progress} className="h-2" />
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Next Resources:</h4>
                      {path.resources.map((resource, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                          {getResourceIcon(resource.type)}
                          <div className="flex-1">
                            <div className="font-medium text-sm">{resource.title}</div>
                            <div className="text-xs text-muted-foreground">
                              {resource.duration || `${resource.pages} pages` || `${resource.exercises} exercises`}
                            </div>
                          </div>
                          <Button size="sm" variant="ghost">Start</Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="bg-gradient-card shadow-md">
                <CardContent className="p-8 text-center">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h4 className="text-lg font-semibold mb-2">Sign in to track your progress</h4>
                  <p className="text-muted-foreground mb-4">
                    Create an account to access personalized learning paths and track your progress
                  </p>
                  <Button onClick={() => window.location.href = '/auth'}>
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Recent Activity & Recommendations */}
          <div className="space-y-6">
            {user ? (
              <>
                {/* Recent Activity */}
                <Card className="bg-gradient-card">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Your latest learning progress</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                          <div className="flex-1">
                            <div className="text-sm font-medium">
                              {activity.action} {activity.resource}
                            </div>
                            <div className="text-xs text-muted-foreground">{activity.time}</div>
                          </div>
                          {activity.score && (
                            <Badge variant="secondary">{activity.score}%</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* AI Recommendations */}
                <Card className="bg-gradient-ai text-secondary-foreground">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
                      AI Recommendations
                    </CardTitle>
                    <CardDescription className="text-secondary-foreground/80">
                      Personalized suggestions based on your progress
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-white/10 rounded-lg">
                        <div className="font-medium text-sm">Focus on Practice</div>
                        <div className="text-xs opacity-90">
                          Your quiz scores suggest more hands-on coding exercises would help solidify concepts
                        </div>
                      </div>
                      <div className="p-3 bg-white/10 rounded-lg">
                        <div className="font-medium text-sm">Review Linear Algebra</div>
                        <div className="text-xs opacity-90">
                          Strengthening math fundamentals will boost your ML understanding
                        </div>
                      </div>
                      <Button size="sm" variant="secondary" className="w-full mt-4">
                        View All Recommendations
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="bg-gradient-card">
                <CardContent className="p-8 text-center">
                  <Award className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h4 className="text-lg font-semibold mb-2">Unlock AI Recommendations</h4>
                  <p className="text-muted-foreground mb-4">
                    Get personalized learning suggestions powered by AI
                  </p>
                  <Button onClick={() => window.location.href = '/auth'}>
                    Sign Up Now
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default LearningDashboard;