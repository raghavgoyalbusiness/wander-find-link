import { beforeEach, describe, expect, it, vi } from 'vitest';
import { submitCommunitySuggestion } from '@/lib/community-suggestions';

const { from, insert } = vi.hoisted(() => ({
  from: vi.fn(),
  insert: vi.fn(),
}));

vi.mock('@/integrations/supabase/client', () => ({
  supabase: { from },
}));

describe('community suggestions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    from.mockReturnValue({ insert });
    insert.mockResolvedValue({ error: null });
  });

  it('saves validated community details for moderation and clears empty links', async () => {
    await submitCommunitySuggestion({
      name: 'Bali Nomad Collective',
      location: 'Canggu, Bali',
      category: 'Entrepreneurs',
      description: 'A community for remote founders in Bali.',
      linkedin_url: '',
      instagram_url: 'https://instagram.com/balinomads',
      facebook_url: '',
      tiktok_url: '',
    });

    expect(from).toHaveBeenCalledWith('community_suggestions');
    expect(insert).toHaveBeenCalledWith({
      name: 'Bali Nomad Collective',
      location: 'Canggu, Bali',
      category: 'Entrepreneurs',
      description: 'A community for remote founders in Bali.',
      linkedin_url: null,
      instagram_url: 'https://instagram.com/balinomads',
      facebook_url: null,
      tiktok_url: null,
    });
  });

  it('rejects unsafe platform links before saving', async () => {
    await expect(submitCommunitySuggestion({
      name: 'Bali Nomad Collective',
      location: 'Canggu, Bali',
      category: 'Entrepreneurs',
      description: 'A community for remote founders in Bali.',
      linkedin_url: 'javascript:alert(1)',
      instagram_url: '',
      facebook_url: '',
      tiktok_url: '',
    })).rejects.toThrow('Please check the community details and try again.');

    expect(from).not.toHaveBeenCalled();
  });
});