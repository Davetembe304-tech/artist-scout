export interface User {
  id: string;
  email: string;
  account_type: 'artist' | 'scout' | 'admin';
  verification_status: string;
  is_active: boolean;
  is_suspended: boolean;
  created_at: string;
}

export interface Artist extends User {
  stage_name: string;
  legal_name: string;
  profile_picture_url?: string;
  cover_photo_url?: string;
  biography?: string;
  years_active?: number;
  country: string;
  province?: string;
  city: string;
  primary_genre: string;
  secondary_genres: string[];
  languages: string[];
  skills: string[];
  instruments: string[];
  influences?: string[];
  achievements?: string[];
  social_links?: Record<string, string>;
  streaming_links?: Record<string, string>;
  profile_completion_percentage: number;
}

export interface Scout extends User {
  professional_name: string;
  company_name?: string;
  position?: string;
  industry_role: string;
  company_website?: string;
  professional_social_links?: Record<string, string>;
  description?: string;
  country: string;
  city: string;
}

export interface Music {
  id: string;
  artist_id: string;
  title: string;
  description?: string;
  file_url: string;
  cover_art_url?: string;
  duration?: number;
  genre: string;
  type: 'song' | 'demo' | 'beat' | 'instrumental';
  is_published: boolean;
  view_count: number;
  like_count: number;
  created_at: string;
  updated_at: string;
}

export interface Video {
  id: string;
  artist_id: string;
  title: string;
  description?: string;
  file_url: string;
  thumbnail_url?: string;
  duration?: number;
  type: 'performance' | 'music_video' | 'freestyle' | 'studio_session' | 'instrument_performance';
  is_published: boolean;
  view_count: number;
  like_count: number;
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan_type: 'artist_pro' | 'scout_pro';
  price: number;
  currency: string;
  status: 'active' | 'cancelled' | 'expired';
  stripe_subscription_id?: string;
  payfast_subscription_id?: string;
  started_at: string;
  renews_at?: string;
  cancelled_at?: string;
  created_at: string;
}

export interface ContactRequest {
  id: string;
  scout_id: string;
  artist_id: string;
  status: 'pending' | 'accepted' | 'declined';
  message?: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
}

export interface Opportunity {
  id: string;
  scout_id: string;
  title: string;
  description: string;
  type: string;
  location?: string;
  deadline?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  opportunity_id: string;
  artist_id: string;
  status: 'pending' | 'accepted' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface TalentEvaluation {
  id: string;
  artist_id: string;
  evaluated_by_user_id: string;
  vocal_ability?: number;
  rap_ability?: number;
  musical_ability?: number;
  songwriting?: number;
  production?: number;
  performance?: number;
  originality?: number;
  creativity?: number;
  consistency?: number;
  professionalism?: number;
  overall_score?: number;
  feedback?: string;
  created_at: string;
  updated_at: string;
}
