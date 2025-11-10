-- Add personalization fields to profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS stream VARCHAR,
ADD COLUMN IF NOT EXISTS subjects TEXT[],
ADD COLUMN IF NOT EXISTS study_hours_per_day INTEGER DEFAULT 2,
ADD COLUMN IF NOT EXISTS preferred_study_time VARCHAR,
ADD COLUMN IF NOT EXISTS preparation_methods TEXT[],
ADD COLUMN IF NOT EXISTS onboarding_completed BOOLEAN DEFAULT FALSE;

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_profiles_stream ON public.profiles(stream);
CREATE INDEX IF NOT EXISTS idx_profiles_onboarding ON public.profiles(onboarding_completed);