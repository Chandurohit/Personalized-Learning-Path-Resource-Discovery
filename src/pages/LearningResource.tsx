import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, BookOpen, Video, FileText, Award, CheckCircle2, Clock, ExternalLink } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

// Helper function to get default video URLs based on subject
const getDefaultVideoUrl = (subject?: string) => {
  const videoMap: Record<string, string> = {
    'Mathematics': 'https://www.youtube.com/embed/OmJ-4B-mS-Y',
    'Physics': 'https://www.youtube.com/embed/ZM8ECpBuQYE',
    'Chemistry': 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'Biology': 'https://www.youtube.com/embed/ydqReeTV_vk',
    'Computer Science': 'https://www.youtube.com/embed/zOjov-2OZ0E',
    'English': 'https://www.youtube.com/embed/hGSQfhlwT5U',
    'History': 'https://www.youtube.com/embed/xuCn8ux2gbs',
    'Geography': 'https://www.youtube.com/embed/KvGsxiy9XKw',
  };
  return videoMap[subject || ''] || 'https://www.youtube.com/embed/dQw4w9WgXcQ';
};

// Helper function to generate quiz questions based on subject
const getQuizQuestions = (subject?: string) => {
  const quizData: Record<string, Array<{ question: string; options: string[]; correct: string; explanation: string }>> = {
    'Mathematics': [
      {
        question: 'What is the derivative of x²?',
        options: ['x', '2x', 'x²', '2x²'],
        correct: '2x',
        explanation: 'Using the power rule: d/dx(x²) = 2x^(2-1) = 2x'
      },
      {
        question: 'What is the value of π (pi) approximately?',
        options: ['3.14', '2.71', '1.41', '1.73'],
        correct: '3.14',
        explanation: 'Pi (π) is approximately 3.14159, commonly rounded to 3.14'
      },
      {
        question: 'What is 5! (5 factorial)?',
        options: ['25', '120', '60', '100'],
        correct: '120',
        explanation: '5! = 5 × 4 × 3 × 2 × 1 = 120'
      }
    ],
    'Computer Science': [
      {
        question: 'What does CPU stand for?',
        options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Computer Processing Unit'],
        correct: 'Central Processing Unit',
        explanation: 'CPU stands for Central Processing Unit, the brain of the computer'
      },
      {
        question: 'Which data structure uses LIFO principle?',
        options: ['Queue', 'Stack', 'Array', 'Tree'],
        correct: 'Stack',
        explanation: 'Stack follows Last In First Out (LIFO) principle'
      },
      {
        question: 'What is the time complexity of binary search?',
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        correct: 'O(log n)',
        explanation: 'Binary search has O(log n) time complexity as it divides the search space in half each time'
      }
    ],
    'Physics': [
      {
        question: 'What is the unit of force?',
        options: ['Joule', 'Newton', 'Watt', 'Pascal'],
        correct: 'Newton',
        explanation: 'The SI unit of force is Newton (N), named after Sir Isaac Newton'
      },
      {
        question: "What is Newton's Second Law?",
        options: ['F = ma', 'E = mc²', 'v = u + at', 'P = mv'],
        correct: 'F = ma',
        explanation: "Newton's Second Law states that Force equals mass times acceleration (F = ma)"
      },
      {
        question: 'What is the speed of light in vacuum?',
        options: ['3 × 10⁸ m/s', '3 × 10⁶ m/s', '3 × 10⁹ m/s', '3 × 10⁷ m/s'],
        correct: '3 × 10⁸ m/s',
        explanation: 'The speed of light in vacuum is approximately 3 × 10⁸ meters per second'
      }
    ]
  };

  return quizData[subject || 'Computer Science'] || quizData['Computer Science'];
};

const LearningResource = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const { progress: userProgress, updateProgress, isUpdating } = useUserProgress(id);
  const [notes, setNotes] = useState("");
  const [localProgress, setLocalProgress] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const { data: resource, isLoading } = useQuery({
    queryKey: ['learning-resource', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('learning_resources')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  useEffect(() => {
    if (userProgress) {
      const progress = Array.isArray(userProgress) ? userProgress[0] : userProgress;
      setLocalProgress(progress?.progress_percentage || 0);
    }
  }, [userProgress]);

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-5 w-5" />;
      case 'pdf': return <FileText className="h-5 w-5" />;
      case 'quiz': return <Award className="h-5 w-5" />;
      default: return <BookOpen className="h-5 w-5" />;
    }
  };

  const getDifficultyColor = (level?: string) => {
    switch (level) {
      case 'beginner': return 'bg-success-soft text-success';
      case 'intermediate': return 'bg-[hsl(45,93%,90%)] text-[hsl(45,93%,40%)]';
      case 'advanced': return 'bg-[hsl(0,84%,90%)] text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const handleProgressUpdate = async (newProgress: number) => {
    if (!user || !id) return;
    
    setLocalProgress(newProgress);
    const status = newProgress === 100 ? 'completed' : newProgress > 0 ? 'in_progress' : 'not_started';
    
    updateProgress({
      resource_id: id,
      completion_status: status,
      progress_percentage: newProgress,
    });

    if (newProgress === 100) {
      toast({
        title: "Congratulations! 🎉",
        description: "You've completed this learning resource!",
      });
    }
  };

  const handleMarkComplete = () => {
    handleProgressUpdate(100);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-md w-full mx-4">
          <CardHeader>
            <CardTitle>Authentication Required</CardTitle>
            <CardDescription>Please sign in to access learning resources</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate('/auth')} className="w-full">Sign In</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading resource...</div>
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-md w-full mx-4">
          <CardHeader>
            <CardTitle>Resource Not Found</CardTitle>
            <CardDescription>The learning resource you're looking for doesn't exist</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate('/')} className="w-full">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Resources
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <Button variant="ghost" onClick={() => navigate('/')} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Resources
          </Button>
          
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-primary-soft text-primary">
                  {getContentIcon(resource.content_type)}
                </div>
                <Badge variant="secondary">{resource.content_type}</Badge>
                {resource.difficulty_level && (
                  <Badge className={getDifficultyColor(resource.difficulty_level)}>
                    {resource.difficulty_level}
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold mb-2">{resource.title}</h1>
              <p className="text-muted-foreground text-lg">{resource.description}</p>
              {resource.subject && (
                <Badge variant="outline" className="mt-3">{resource.subject}</Badge>
              )}
            </div>
          </div>

          {/* Progress Section */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Your Progress</span>
              <span className="font-semibold">{localProgress}%</span>
            </div>
            <Progress value={localProgress} className="h-2" />
            <div className="flex gap-3">
              <Button
                onClick={handleMarkComplete}
                disabled={isUpdating || localProgress === 100}
                className="gap-2"
              >
                <CheckCircle2 className="h-4 w-4" />
                {localProgress === 100 ? 'Completed' : 'Mark as Complete'}
              </Button>
              {resource.url && (
                <Button variant="outline" onClick={() => window.open(resource.url, '_blank')} className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Open External Resource
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="content" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Learning Content</CardTitle>
                <CardDescription>
                  Interactive learning experience for {resource.title}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {resource.content_type === 'video' && (
                  <div className="space-y-4">
                    <div className="aspect-video bg-black rounded-lg overflow-hidden">
                      <iframe
                        width="100%"
                        height="100%"
                        src={resource.url || getDefaultVideoUrl(resource.subject)}
                        title={resource.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                    <div className="prose max-w-none">
                      <div className="bg-card border rounded-lg p-6 space-y-4">
                        <h3 className="text-xl font-semibold">Video Summary & Key Points</h3>
                        <div className="space-y-3 text-sm">
                          <p className="leading-relaxed">{resource.description}</p>
                          <div className="space-y-2">
                            <p className="font-medium">What you'll learn:</p>
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                              <li>Core concepts and fundamentals</li>
                              <li>Practical examples and use cases</li>
                              <li>Best practices and common patterns</li>
                              <li>Tips for real-world application</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {resource.content_type === 'pdf' && (
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-primary/20 rounded-lg p-8 bg-gradient-to-br from-primary/5 to-primary/10 text-center space-y-4">
                      <FileText className="h-16 w-16 mx-auto text-primary" />
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Reading Material</h3>
                        <p className="text-muted-foreground">
                          Comprehensive documentation and study guide
                        </p>
                      </div>
                    </div>
                    <div className="prose max-w-none">
                      <Card>
                        <CardContent className="pt-6">
                          <h3 className="text-2xl font-bold mb-4">{resource.title}</h3>
                          <div className="space-y-4 text-base leading-relaxed">
                            <p className="text-muted-foreground">{resource.description}</p>
                            
                            <div className="bg-muted/50 rounded-lg p-6 space-y-3">
                              <h4 className="text-lg font-semibold">Introduction</h4>
                              <p>
                                This comprehensive guide covers everything you need to know about {resource.subject?.toLowerCase()}. 
                                Through detailed explanations and practical examples, you'll develop a deep understanding of the topic.
                              </p>
                            </div>

                            <div className="space-y-3">
                              <h4 className="text-lg font-semibold">Key Topics Covered</h4>
                              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                <li>Fundamental principles and core concepts</li>
                                <li>Step-by-step tutorials and walkthroughs</li>
                                <li>Real-world applications and case studies</li>
                                <li>Advanced techniques and optimization strategies</li>
                                <li>Common pitfalls and how to avoid them</li>
                              </ul>
                            </div>

                            <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-4">
                              <p className="font-medium">💡 Study Tip</p>
                              <p className="text-sm text-muted-foreground mt-1">
                                Take notes as you read and mark your progress. Review key concepts regularly for better retention.
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                )}

                {resource.content_type === 'quiz' && (
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-primary/20 rounded-lg p-8 bg-gradient-to-br from-primary/5 to-primary/10 text-center space-y-4">
                      <Award className="h-16 w-16 mx-auto text-primary" />
                      <div>
                        <h3 className="text-xl font-semibold mb-2">Knowledge Assessment</h3>
                        <p className="text-muted-foreground">
                          Test your understanding with interactive questions
                        </p>
                      </div>
                    </div>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="space-y-6">
                          <div>
                            <h3 className="text-2xl font-bold mb-2">{resource.title}</h3>
                            <p className="text-muted-foreground">{resource.description}</p>
                          </div>

                          {!quizSubmitted ? (
                            <>
                              <div className="space-y-6">
                                {getQuizQuestions(resource.subject).map((question, idx) => (
                                  <div key={idx} className="border rounded-lg p-6 space-y-4">
                                    <p className="font-semibold text-lg">Question {idx + 1}: {question.question}</p>
                                    <div className="space-y-3">
                                      {question.options.map((option, optIdx) => (
                                        <button
                                          key={optIdx}
                                          onClick={() => setQuizAnswers({ ...quizAnswers, [idx]: option })}
                                          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                                            quizAnswers[idx] === option
                                              ? 'border-primary bg-primary/10'
                                              : 'border-border hover:border-primary/50'
                                          }`}
                                        >
                                          <div className="flex items-center gap-3">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                              quizAnswers[idx] === option ? 'border-primary' : 'border-border'
                                            }`}>
                                              {quizAnswers[idx] === option && (
                                                <div className="w-3 h-3 rounded-full bg-primary" />
                                              )}
                                            </div>
                                            <span>{option}</span>
                                          </div>
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <Button 
                                className="w-full" 
                                size="lg"
                                onClick={() => {
                                  const questions = getQuizQuestions(resource.subject);
                                  let score = 0;
                                  questions.forEach((q, idx) => {
                                    if (quizAnswers[idx] === q.correct) score++;
                                  });
                                  setQuizScore(score);
                                  setQuizSubmitted(true);
                                  const percentage = Math.round((score / questions.length) * 100);
                                  handleProgressUpdate(percentage);
                                }}
                                disabled={Object.keys(quizAnswers).length < getQuizQuestions(resource.subject).length}
                              >
                                Submit Quiz
                              </Button>
                            </>
                          ) : (
                            <div className="space-y-6">
                              <div className="bg-primary/10 border-2 border-primary rounded-lg p-6 text-center space-y-3">
                                <Award className="h-12 w-12 mx-auto text-primary" />
                                <h3 className="text-2xl font-bold">Quiz Complete!</h3>
                                <p className="text-3xl font-bold text-primary">
                                  {quizScore} / {getQuizQuestions(resource.subject).length}
                                </p>
                                <p className="text-muted-foreground">
                                  You scored {Math.round((quizScore / getQuizQuestions(resource.subject).length) * 100)}%
                                </p>
                              </div>

                              <div className="space-y-6">
                                <h4 className="text-lg font-semibold">Answer Review</h4>
                                {getQuizQuestions(resource.subject).map((question, idx) => (
                                  <div key={idx} className="border rounded-lg p-6 space-y-4">
                                    <p className="font-semibold">Question {idx + 1}: {question.question}</p>
                                    <div className="space-y-2">
                                      <div className={`p-3 rounded-lg ${
                                        quizAnswers[idx] === question.correct 
                                          ? 'bg-success-soft border-2 border-success' 
                                          : 'bg-destructive/10 border-2 border-destructive'
                                      }`}>
                                        <p className="text-sm font-medium">Your answer: {quizAnswers[idx]}</p>
                                      </div>
                                      {quizAnswers[idx] !== question.correct && (
                                        <div className="p-3 rounded-lg bg-success-soft border-2 border-success">
                                          <p className="text-sm font-medium">Correct answer: {question.correct}</p>
                                        </div>
                                      )}
                                      <p className="text-sm text-muted-foreground mt-2">{question.explanation}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <Button 
                                className="w-full" 
                                variant="outline"
                                size="lg"
                                onClick={() => {
                                  setQuizAnswers({});
                                  setQuizSubmitted(false);
                                  setQuizScore(0);
                                }}
                              >
                                Retake Quiz
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {(resource.content_type === 'article' || resource.content_type === 'notes') && (
                  <div className="prose prose-lg max-w-none">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-6">
                          <BookOpen className="h-8 w-8 text-primary" />
                          <h2 className="text-3xl font-bold m-0">{resource.title}</h2>
                        </div>
                        
                        <div className="space-y-6 text-base leading-relaxed">
                          <p className="text-lg text-muted-foreground italic border-l-4 border-primary pl-4">
                            {resource.description}
                          </p>

                          <div>
                            <h3 className="text-2xl font-semibold mb-3">Overview</h3>
                            <p>
                              Welcome to this comprehensive guide on {resource.title.toLowerCase()}. 
                              This article provides an in-depth exploration of the subject, combining theoretical knowledge 
                              with practical applications to give you a complete understanding.
                            </p>
                          </div>

                          <div className="bg-muted/50 rounded-lg p-6">
                            <h3 className="text-2xl font-semibold mb-4">Getting Started</h3>
                            <p className="mb-4">
                              Before diving deep into {resource.subject?.toLowerCase()}, it's important to understand 
                              the foundational concepts. This section will walk you through the basics and prepare you 
                              for more advanced topics.
                            </p>
                            <ul className="space-y-2">
                              <li>✓ Understand the core principles</li>
                              <li>✓ Learn through practical examples</li>
                              <li>✓ Apply knowledge to real scenarios</li>
                              <li>✓ Practice with hands-on exercises</li>
                            </ul>
                          </div>

                          <div>
                            <h3 className="text-2xl font-semibold mb-3">Core Concepts</h3>
                            <p>
                              The fundamental building blocks of this topic include several key concepts that work together 
                              to form a comprehensive understanding. Let's explore each one:
                            </p>
                            
                            <div className="mt-4 space-y-4">
                              <div className="border-l-4 border-primary/50 pl-4">
                                <h4 className="text-xl font-semibold mb-2">Concept 1: Fundamentals</h4>
                                <p className="text-muted-foreground">
                                  Master the essential building blocks and terminology. Understanding these basics 
                                  is crucial for everything that follows.
                                </p>
                              </div>
                              
                              <div className="border-l-4 border-primary/50 pl-4">
                                <h4 className="text-xl font-semibold mb-2">Concept 2: Practical Application</h4>
                                <p className="text-muted-foreground">
                                  Learn how to apply theoretical knowledge to solve real-world problems and challenges.
                                </p>
                              </div>
                              
                              <div className="border-l-4 border-primary/50 pl-4">
                                <h4 className="text-xl font-semibold mb-2">Concept 3: Advanced Techniques</h4>
                                <p className="text-muted-foreground">
                                  Explore sophisticated approaches and optimization strategies used by experts in the field.
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                            <h4 className="text-lg font-semibold mb-2 flex items-center gap-2">
                              <span>💡</span> Pro Tip
                            </h4>
                            <p className="text-muted-foreground">
                              Take breaks while learning and review previous sections regularly. 
                              Active recall and spaced repetition are proven techniques for better retention.
                            </p>
                          </div>

                          <div>
                            <h3 className="text-2xl font-semibold mb-3">Summary</h3>
                            <p>
                              You've now covered the essential aspects of {resource.title.toLowerCase()}. 
                              Remember to practice regularly and apply what you've learned. Use the progress tracker 
                              to mark your completion and take notes to reinforce your understanding.
                            </p>
                          </div>

                          <div className="bg-success-soft border border-success/20 rounded-lg p-6">
                            <h4 className="text-lg font-semibold mb-2">Next Steps</h4>
                            <ul className="space-y-2 text-sm">
                              <li>• Complete the progress tracking</li>
                              <li>• Take notes on key concepts</li>
                              <li>• Explore related resources</li>
                              <li>• Practice with real examples</li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                <div className="flex items-center justify-between pt-6 border-t">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Last accessed: {(() => {
                      const progress = Array.isArray(userProgress) ? userProgress[0] : userProgress;
                      return progress?.last_accessed ? new Date(progress.last_accessed).toLocaleDateString() : 'Never';
                    })()}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => handleProgressUpdate(Math.min(100, localProgress + 25))}
                      disabled={isUpdating || localProgress === 100}
                    >
                      +25% Progress
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notes" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Notes</CardTitle>
                <CardDescription>
                  Take notes as you learn to help retention
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Write your notes here..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[300px]"
                />
                <Button className="mt-4" disabled>
                  Save Notes (Coming Soon)
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
                <CardDescription>
                  Track your journey through this resource
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Completion</p>
                    <p className="text-3xl font-bold">{localProgress}%</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="text-xl font-semibold capitalize">
                      {localProgress === 100 ? 'Completed' : localProgress > 0 ? 'In Progress' : 'Not Started'}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Time Spent</p>
                    <p className="text-xl font-semibold">
                      {(() => {
                        const progress = Array.isArray(userProgress) ? userProgress[0] : userProgress;
                        return progress?.time_spent_minutes || 0;
                      })()} min
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <h4 className="font-semibold mb-4">Quick Actions</h4>
                  <div className="grid gap-2">
                    <Button
                      variant="outline"
                      onClick={() => handleProgressUpdate(0)}
                      disabled={isUpdating}
                    >
                      Reset Progress
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleProgressUpdate(50)}
                      disabled={isUpdating}
                    >
                      Set to 50%
                    </Button>
                    <Button
                      onClick={() => handleProgressUpdate(100)}
                      disabled={isUpdating}
                    >
                      Mark Complete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LearningResource;
