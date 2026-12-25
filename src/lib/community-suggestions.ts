import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { Category } from '@/lib/types';

export const communitySuggestionCategories: Category[] = [
  'Entrepreneurs',
  'Tech',
  'Design',
  'Marketing',
  'Finance',
  'Creators',
  'Wellness',
];

const platformUrlSchema = z
  .string()
  .trim()
  .max(2048, 'Links must be under 2048 characters')
  .refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return (url.protocol === 'http:' || url.protocol === 'https:') && Boolean(url.hostname);
    } catch {
      return false;
    }
  }, 'Enter a valid HTTP or HTTPS URL');

export const communitySuggestionSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must be under 100 characters'),
  location: z.string().trim().min(2, 'Location is required').max(100, 'Location must be under 100 characters'),
  category: z
    .string()
    .min(1, 'Please select a category')
    .refine((value) => communitySuggestionCategories.includes(value as Category), 'Please select a valid category'),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(500, 'Description must be under 500 characters'),
  linkedin_url: platformUrlSchema,
  instagram_url: platformUrlSchema,
  facebook_url: platformUrlSchema,
  tiktok_url: platformUrlSchema,
});

export type SuggestionForm = z.infer<typeof communitySuggestionSchema>;

export async function submitCommunitySuggestion(input: unknown): Promise<void> {
  const result = communitySuggestionSchema.safeParse(input);
  if (!result.success) {
    throw new Error('Please check the community details and try again.');
  }

  const suggestion = result.data;
  const { error } = await supabase.from('community_suggestions').insert({
    name: suggestion.name,
    location: suggestion.location,
    category: suggestion.category,
    description: suggestion.description,
    linkedin_url: suggestion.linkedin_url || null,
    instagram_url: suggestion.instagram_url || null,
    facebook_url: suggestion.facebook_url || null,
    tiktok_url: suggestion.tiktok_url || null,
  });

  if (error) throw error;
}