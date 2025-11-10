import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useToast } from '@/hooks/use-toast';
import { Brain, GraduationCap, Clock, BookOpen } from 'lucide-react';

const STREAMS = ['Science', 'Commerce', 'Arts', 'Engineering', 'Medical', 'Law', 'Other'];

const SUBJECTS = {
  Science: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'Computer Science'],
  Commerce: ['Accounting', 'Economics', 'Business Studies', 'Statistics', 'Mathematics'],
  Arts: ['History', 'Political Science', 'Psychology', 'Sociology', 'English Literature'],
  Engineering: ['Computer Science', 'Mechanical', 'Electrical', 'Civil', 'Electronics'],
  Medical: ['Anatomy', 'Physiology', 'Biochemistry', 'Pharmacology', 'Pathology'],
  Law: ['Constitutional Law', 'Criminal Law', 'Corporate Law', 'Civil Law', 'International Law'],
  Other: ['General Studies', 'Current Affairs', 'General Knowledge']
};

const STUDY_TIMES = ['Early Morning (5-8 AM)', 'Morning (8-12 PM)', 'Afternoon (12-4 PM)', 'Evening (4-8 PM)', 'Night (8-12 AM)', 'Late Night (12-5 AM)'];

const PREPARATION_METHODS = ['Video Lectures', 'Reading Materials', 'Practice Questions', 'Interactive Quizzes', 'Live Classes', 'Study Groups', 'Self-Study Notes'];

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [stream, setStream] = useState<string>('');
  const [subjects, setSubjects] = useState<string[]>([]);
  const [studyHours, setStudyHours] = useState<number>(2);
  const [studyTime, setStudyTime] = useState<string>('');
  const [prepMethods, setPrepMethods] = useState<string[]>([]);
  
  const { updateProfile, isUpdating } = useUserProfile();
  const { toast } = useToast();
  const navigate = useNavigate();

  const availableSubjects = stream ? SUBJECTS[stream as keyof typeof SUBJECTS] : [];

  const toggleSubject = (subject: string) => {
    setSubjects(prev => 
      prev.includes(subject) 
        ? prev.filter(s => s !== subject)
        : [...prev, subject]
    );
  };

  const togglePrepMethod = (method: string) => {
    setPrepMethods(prev => 
      prev.includes(method) 
        ? prev.filter(m => m !== method)
        : [...prev, method]
    );
  };

  const handleComplete = () => {
    updateProfile({
      stream,
      subjects,
      study_hours_per_day: studyHours,
      preferred_study_time: studyTime,
      preparation_methods: prepMethods,
      onboarding_completed: true,
    }, {
      onSuccess: () => {
        toast({
          title: "Profile Updated!",
          description: "Your learning preferences have been saved.",
        });
        navigate('/');
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <GraduationCap className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold mb-2">Choose Your Stream</h2>
              <p className="text-muted-foreground">Select the field you're focusing on</p>
            </div>
            
            <div className="space-y-2">
              <Label>Stream</Label>
              <Select value={stream} onValueChange={setStream}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your stream" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {STREAMS.map(s => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button 
              onClick={() => setStep(2)} 
              disabled={!stream}
              className="w-full"
            >
              Next
            </Button>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold mb-2">Select Your Subjects</h2>
              <p className="text-muted-foreground">Choose the subjects you want to learn</p>
            </div>

            <div className="space-y-3">
              {availableSubjects.map(subject => (
                <div key={subject} className="flex items-center space-x-2">
                  <Checkbox 
                    id={subject}
                    checked={subjects.includes(subject)}
                    onCheckedChange={() => toggleSubject(subject)}
                  />
                  <Label htmlFor={subject} className="cursor-pointer">{subject}</Label>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                Back
              </Button>
              <Button 
                onClick={() => setStep(3)} 
                disabled={subjects.length === 0}
                className="flex-1"
              >
                Next
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Clock className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold mb-2">Study Schedule</h2>
              <p className="text-muted-foreground">Set your preferred study time and duration</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Preferred Study Time</Label>
                <Select value={studyTime} onValueChange={setStudyTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="When do you prefer to study?" />
                  </SelectTrigger>
                  <SelectContent className="bg-background">
                    {STUDY_TIMES.map(time => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Study Hours Per Day: {studyHours} hours</Label>
                <input 
                  type="range" 
                  min="1" 
                  max="12" 
                  value={studyHours}
                  onChange={(e) => setStudyHours(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setStep(2)} variant="outline" className="flex-1">
                Back
              </Button>
              <Button 
                onClick={() => setStep(4)} 
                disabled={!studyTime}
                className="flex-1"
              >
                Next
              </Button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <Brain className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold mb-2">Learning Methods</h2>
              <p className="text-muted-foreground">How do you like to learn?</p>
            </div>

            <div className="space-y-3">
              {PREPARATION_METHODS.map(method => (
                <div key={method} className="flex items-center space-x-2">
                  <Checkbox 
                    id={method}
                    checked={prepMethods.includes(method)}
                    onCheckedChange={() => togglePrepMethod(method)}
                  />
                  <Label htmlFor={method} className="cursor-pointer">{method}</Label>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setStep(3)} variant="outline" className="flex-1">
                Back
              </Button>
              <Button 
                onClick={handleComplete}
                disabled={prepMethods.length === 0 || isUpdating}
                className="flex-1"
              >
                {isUpdating ? 'Saving...' : 'Complete Setup'}
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-center">Personalize Your Learning</CardTitle>
          <CardDescription className="text-center">
            Step {step} of 4 - Let's customize your learning experience
          </CardDescription>
        </CardHeader>
        <CardContent>
          {renderStep()}
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;
