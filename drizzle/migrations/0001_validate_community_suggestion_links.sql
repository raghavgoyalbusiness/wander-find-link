ALTER TABLE public.community_suggestions
  ADD CONSTRAINT community_suggestions_linkedin_http_url CHECK (
    linkedin_url IS NULL OR (
      char_length(linkedin_url) <= 2048
      AND linkedin_url ~* '^https?://[A-Za-z0-9.-]+(:[0-9]{1,5})?([/?#][^[:space:]]*)?$'
    )
  ),
  ADD CONSTRAINT community_suggestions_instagram_http_url CHECK (
    instagram_url IS NULL OR (
      char_length(instagram_url) <= 2048
      AND instagram_url ~* '^https?://[A-Za-z0-9.-]+(:[0-9]{1,5})?([/?#][^[:space:]]*)?$'
    )
  ),
  ADD CONSTRAINT community_suggestions_facebook_http_url CHECK (
    facebook_url IS NULL OR (
      char_length(facebook_url) <= 2048
      AND facebook_url ~* '^https?://[A-Za-z0-9.-]+(:[0-9]{1,5})?([/?#][^[:space:]]*)?$'
    )
  ),
  ADD CONSTRAINT community_suggestions_tiktok_http_url CHECK (
    tiktok_url IS NULL OR (
      char_length(tiktok_url) <= 2048
      AND tiktok_url ~* '^https?://[A-Za-z0-9.-]+(:[0-9]{1,5})?([/?#][^[:space:]]*)?$'
    )
  );