export interface Community {
  id: string;
  name: string;
  location: string;
  country: string;
  flag: string;
  category: Category;
  description: string;
  member_count: number;
  activity_level: 'High' | 'Medium' | 'Low';
  tags: string[];
  linkedin_url?: string;
  instagram_url?: string;
  facebook_url?: string;
  tiktok_url?: string;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar_initials: string;
  avatar_color: string;
  tags: string[];
  primary_platform: Platform;
  profile_url: string;
}

export interface City {
  id: string;
  name: string;
  country: string;
  flag: string;
  community_count: number;
  latitude: number;
  longitude: number;
}

export type Category = 'Entrepreneurs' | 'Tech' | 'Design' | 'Marketing' | 'Finance' | 'Creators' | 'Wellness';
export type Platform = 'LinkedIn' | 'Instagram' | 'Facebook' | 'TikTok';
