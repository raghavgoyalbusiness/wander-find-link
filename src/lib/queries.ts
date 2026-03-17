import { supabase } from '@/integrations/supabase/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { Community, Person, City } from './types';

export function useCommunities() {
  return useQuery({
    queryKey: ['communities'],
    queryFn: async (): Promise<Community[]> => {
      const { data, error } = await supabase
        .from('communities')
        .select('*')
        .order('member_count', { ascending: false });
      if (error) throw error;
      return (data ?? []).map((c) => ({
        id: c.id,
        name: c.name,
        location: c.location,
        country: c.country,
        flag: c.flag,
        category: c.category as Community['category'],
        description: c.description ?? '',
        member_count: c.member_count,
        activity_level: c.activity_level as Community['activity_level'],
        tags: c.tags ?? [],
        linkedin_url: c.linkedin_url ?? undefined,
        instagram_url: c.instagram_url ?? undefined,
        facebook_url: c.facebook_url ?? undefined,
        tiktok_url: c.tiktok_url ?? undefined,
      }));
    },
  });
}

export function usePeople() {
  return useQuery({
    queryKey: ['people'],
    queryFn: async (): Promise<Person[]> => {
      const { data, error } = await supabase.from('people').select('*');
      if (error) throw error;
      return (data ?? []).map((p) => ({
        id: p.id,
        name: p.name,
        role: p.role ?? '',
        location: p.location ?? '',
        avatar_initials: p.avatar_initials,
        avatar_color: p.avatar_color,
        tags: p.tags ?? [],
        primary_platform: p.primary_platform as Person['primary_platform'],
        profile_url: p.profile_url ?? '',
      }));
    },
  });
}

export function useCities() {
  return useQuery({
    queryKey: ['cities'],
    queryFn: async (): Promise<City[]> => {
      const { data, error } = await supabase.from('cities').select('*');
      if (error) throw error;
      return (data ?? []).map((c) => ({
        id: c.id,
        name: c.name,
        country: c.country,
        flag: c.flag,
        community_count: c.community_count,
        latitude: c.latitude,
        longitude: c.longitude,
      }));
    },
  });
}

export function useSavedCommunities() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['saved_communities', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('saved_communities')
        .select('community_id')
        .eq('user_id', user!.id);
      if (error) throw error;
      return new Set((data ?? []).map((s) => s.community_id));
    },
  });
}

export function useToggleSave() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ communityId, isSaved }: { communityId: string; isSaved: boolean }) => {
      if (!user) throw new Error('Must be logged in');
      if (isSaved) {
        const { error } = await supabase
          .from('saved_communities')
          .delete()
          .eq('user_id', user.id)
          .eq('community_id', communityId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('saved_communities')
          .insert({ user_id: user.id, community_id: communityId });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved_communities'] });
    },
  });
}
