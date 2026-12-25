CREATE TABLE public.community_suggestions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  location text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  linkedin_url text,
  instagram_url text,
  facebook_url text,
  tiktok_url text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT community_suggestions_name_valid CHECK (char_length(btrim(name)) BETWEEN 2 AND 100),
  CONSTRAINT community_suggestions_location_valid CHECK (char_length(btrim(location)) BETWEEN 2 AND 100),
  CONSTRAINT community_suggestions_category_valid CHECK (category IN ('Entrepreneurs', 'Tech', 'Design', 'Marketing', 'Finance', 'Creators', 'Wellness')),
  CONSTRAINT community_suggestions_description_valid CHECK (char_length(btrim(description)) BETWEEN 10 AND 500),
  CONSTRAINT community_suggestions_status_valid CHECK (status IN ('pending', 'approved', 'rejected')),
  CONSTRAINT community_suggestions_linkedin_url_valid CHECK (linkedin_url IS NULL OR (char_length(linkedin_url) <= 2048 AND linkedin_url ~* '^https?://' AND linkedin_url !~ '[[:space:]]')),
  CONSTRAINT community_suggestions_instagram_url_valid CHECK (instagram_url IS NULL OR (char_length(instagram_url) <= 2048 AND instagram_url ~* '^https?://' AND instagram_url !~ '[[:space:]]')),
  CONSTRAINT community_suggestions_facebook_url_valid CHECK (facebook_url IS NULL OR (char_length(facebook_url) <= 2048 AND facebook_url ~* '^https?://' AND facebook_url !~ '[[:space:]]')),
  CONSTRAINT community_suggestions_tiktok_url_valid CHECK (tiktok_url IS NULL OR (char_length(tiktok_url) <= 2048 AND tiktok_url ~* '^https?://' AND tiktok_url !~ '[[:space:]]'))
);

GRANT INSERT (name, location, category, description, linkedin_url, instagram_url, facebook_url, tiktok_url) ON public.community_suggestions TO anon, authenticated;
GRANT ALL ON public.community_suggestions TO service_role;
ALTER TABLE public.community_suggestions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit pending community suggestions"
  ON public.community_suggestions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'pending');