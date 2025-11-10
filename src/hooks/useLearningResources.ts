import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  content_type: 'pdf' | 'video' | 'article' | 'quiz' | 'notes';
  url?: string;
  subject?: string;
  difficulty_level?: 'beginner' | 'intermediate' | 'advanced';
  tags?: string[];
  created_at: string;
  updated_at: string;
}

export const useLearningResources = (searchQuery?: string, subject?: string) => {
  return useQuery({
    queryKey: ['learning-resources', searchQuery, subject],
    queryFn: async () => {
      let query = supabase
        .from('learning_resources')
        .select('*')
        .order('created_at', { ascending: false });

      if (searchQuery) {
        query = query.or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
      }

      if (subject) {
        query = query.eq('subject', subject);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data as LearningResource[];
    },
  });
};