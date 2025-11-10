import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface UserProgress {
  id: string;
  user_id: string;
  resource_id: string;
  completion_status: 'not_started' | 'in_progress' | 'completed';
  progress_percentage: number;
  time_spent_minutes: number;
  last_accessed: string | null;
  created_at: string;
  updated_at: string;
}

export const useUserProgress = (resourceId?: string) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: progress, isLoading } = useQuery({
    queryKey: ['user-progress', user?.id, resourceId],
    queryFn: async () => {
      if (!user) return null;
      
      if (resourceId) {
        const { data, error } = await supabase
          .from('user_progress')
          .select('*')
          .eq('user_id', user.id)
          .eq('resource_id', resourceId)
          .maybeSingle();

        if (error) throw error;
        return data as UserProgress | null;
      }

      const { data, error } = await supabase
        .from('user_progress')
        .select('*')
        .eq('user_id', user.id);

      if (error) throw error;
      return data as UserProgress[];
    },
    enabled: !!user,
  });

  const updateProgress = useMutation({
    mutationFn: async (updates: { 
      resource_id: string;
      completion_status?: 'not_started' | 'in_progress' | 'completed';
      progress_percentage?: number;
      time_spent_minutes?: number;
    }) => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) throw new Error('No user session');

      const { data: existing } = await supabase
        .from('user_progress')
        .select('id')
        .eq('user_id', session.user.id)
        .eq('resource_id', updates.resource_id)
        .maybeSingle();

      if (existing) {
        const { data, error } = await supabase
          .from('user_progress')
          .update({
            ...updates,
            last_accessed: new Date().toISOString(),
          })
          .eq('id', existing.id)
          .select()
          .single();

        if (error) throw error;
        return data;
      } else {
        const { data, error } = await supabase
          .from('user_progress')
          .insert({
            user_id: session.user.id,
            ...updates,
            last_accessed: new Date().toISOString(),
          })
          .select()
          .single();

        if (error) throw error;
        return data;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-progress'] });
    },
  });

  return {
    progress,
    isLoading,
    updateProgress: updateProgress.mutate,
    isUpdating: updateProgress.isPending,
  };
};
