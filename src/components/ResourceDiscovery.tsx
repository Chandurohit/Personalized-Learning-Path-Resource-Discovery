import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, BookOpen, Video, FileText, Award } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLearningResources } from "@/hooks/useLearningResources";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useToast } from "@/hooks/use-toast";

const ResourceDiscovery = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const navigate = useNavigate();
  const { user } = useAuth();
  const { profile } = useUserProfile();
  const { updateProgress } = useUserProgress();
  const { toast } = useToast();
  const { data: resources, isLoading } = useLearningResources(searchQuery, selectedSubject);

  // Extract unique subjects from all resources
  const allSubjects = resources 
    ? Array.from(new Set(resources.map(r => r.subject).filter(Boolean))) as string[]
    : [];

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'pdf': return <FileText className="h-4 w-4" />;
      case 'quiz': return <Award className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getDifficultyColor = (level?: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Resource Discovery</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {profile?.subjects ? `Find resources for ${profile.subjects.join(', ')} and more` : 'AI-powered semantic search through your learning materials'}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search learning resources..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <select className="px-3 py-2 border rounded-md bg-background" value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
            <option value="">All Subjects</option>
            {allSubjects.map(subject => <option key={subject} value={subject}>{subject}</option>)}
          </select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? Array.from({ length: 6 }).map((_, i) => <Card key={i} className="animate-pulse"><CardHeader><div className="h-4 bg-muted rounded w-3/4"></div></CardHeader></Card>) : 
          resources?.length ? resources.map((resource) => (
            <Card key={resource.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">{resource.title}</CardTitle>
                  <Badge variant="secondary" className="ml-2 shrink-0 flex items-center gap-1">{getContentIcon(resource.content_type)}{resource.content_type}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-sm leading-relaxed">{resource.description}</CardDescription>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  {resource.subject && <Badge variant="outline" className="text-xs">{resource.subject}</Badge>}
                  {resource.difficulty_level && <Badge variant="outline" className={`text-xs ${getDifficultyColor(resource.difficulty_level)}`}>{resource.difficulty_level}</Badge>}
                </div>
                <Button className="w-full" onClick={() => {
                  if (!user) { 
                    navigate('/auth'); 
                    return; 
                  }
                  updateProgress({ 
                    resource_id: resource.id, 
                    completion_status: 'in_progress', 
                    progress_percentage: 0 
                  });
                  navigate(`/resource/${resource.id}`);
                }}>{user ? 'Start Learning' : 'Sign in to Learn'}</Button>
              </CardContent>
            </Card>
          )) : <div className="col-span-full text-center py-12"><BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" /><p className="text-lg text-muted-foreground">No resources found</p></div>}
        </div>
      </div>
    </section>
  );
};

export default ResourceDiscovery;
