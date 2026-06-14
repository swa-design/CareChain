-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  date_of_birth DATE,
  gender TEXT,
  language TEXT DEFAULT 'en',
  role TEXT DEFAULT 'patient' CHECK (role IN ('patient', 'family', 'caregiver', 'doctor', 'health_worker', 'admin')),
  health_score INTEGER DEFAULT 75,
  profile_image_url TEXT,
  emergency_contacts JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Family members / dependents
CREATE TABLE family_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  relationship TEXT,
  dependent_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  can_view_reports BOOLEAN DEFAULT true,
  can_receive_alerts BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Medications
CREATE TABLE medications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  dosage TEXT,
  frequency TEXT,
  times JSONB DEFAULT '[]',
  start_date DATE,
  end_date DATE,
  notes TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Medication adherence records
CREATE TABLE medication_adherence (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  medication_id UUID REFERENCES medications(id) ON DELETE CASCADE,
  scheduled_time TIMESTAMPTZ,
  taken_at TIMESTAMPTZ,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'taken', 'missed', 'skipped')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Symptom logs
CREATE TABLE symptom_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  symptoms JSONB DEFAULT '[]',
  voice_transcript TEXT,
  original_language TEXT,
  clinical_summary TEXT,
  severity INTEGER DEFAULT 3 CHECK (severity >= 1 AND severity <= 10),
  duration TEXT,
  triggers JSONB DEFAULT '[]',
  body_parts JSONB DEFAULT '[]',
  risk_level TEXT DEFAULT 'low' CHECK (risk_level IN ('low', 'moderate', 'high', 'critical')),
  emotion_signals JSONB DEFAULT '[]',
  ai_insights JSONB DEFAULT '[]',
  doctor_report_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Body map entries
CREATE TABLE body_map_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  symptom_log_id UUID REFERENCES symptom_logs(id) ON DELETE CASCADE,
  body_part TEXT NOT NULL,
  body_view TEXT DEFAULT 'front' CHECK (body_view IN ('front', 'back', 'side')),
  body_type TEXT DEFAULT 'male' CHECK (body_type IN ('male', 'female')),
  symptom_type TEXT,
  severity INTEGER DEFAULT 3 CHECK (severity >= 1 AND severity <= 10),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily check-ins
CREATE TABLE daily_checkins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  checkin_date DATE DEFAULT CURRENT_DATE,
  mood INTEGER CHECK (mood >= 1 AND mood <= 10),
  pain_level INTEGER CHECK (pain_level >= 0 AND pain_level <= 10),
  sleep_hours DECIMAL,
  water_glasses INTEGER,
  exercise_minutes INTEGER,
  medication_adherence_score INTEGER,
  voice_transcript TEXT,
  ai_insights JSONB DEFAULT '[]',
  risk_flags JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Voice conversations
CREATE TABLE voice_conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  symptom_log_id UUID REFERENCES symptom_logs(id) ON DELETE CASCADE,
  conversation_type TEXT DEFAULT 'symptom' CHECK (conversation_type IN ('symptom', 'checkin', 'reminder', 'general')),
  messages JSONB DEFAULT '[]',
  detected_emotions JSONB DEFAULT '[]',
  urgency_detected BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Appointments
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  doctor_name TEXT,
  doctor_specialty TEXT,
  hospital_clinic TEXT,
  appointment_date TIMESTAMPTZ,
  type TEXT DEFAULT 'consultation',
  notes TEXT,
  status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled', 'rescheduled')),
  reminder_sent BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Doctor reports
CREATE TABLE doctor_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  symptom_log_ids JSONB DEFAULT '[]',
  clinical_summary TEXT,
  health_timeline JSONB DEFAULT '[]',
  risk_assessment JSONB DEFAULT '{}',
  medication_summary JSONB DEFAULT '[]',
  trends_summary JSONB DEFAULT '[]',
  recommendations JSONB DEFAULT '[]',
  generated_at TIMESTAMPTZ DEFAULT NOW(),
  shared_with JSONB DEFAULT '[]',
  pdf_url TEXT,
  qr_code_url TEXT
);

-- Reminder schedules
CREATE TABLE reminder_schedules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  reminder_type TEXT CHECK (reminder_type IN ('medication', 'appointment', 'checkup', 'vaccination', 'checkin')),
  title TEXT,
  description TEXT,
  scheduled_time TIMESTAMPTZ,
  repeat_pattern TEXT,
  is_active BOOLEAN DEFAULT true,
  call_enabled BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reminder call logs
CREATE TABLE reminder_call_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  reminder_schedule_id UUID REFERENCES reminder_schedules(id) ON DELETE CASCADE,
  call_time TIMESTAMPTZ,
  call_duration_seconds INTEGER,
  transcript TEXT,
  detected_emotions JSONB DEFAULT '[]',
  emergency_detected BOOLEAN DEFAULT false,
  response_summary TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Health alerts
CREATE TABLE health_alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  alert_type TEXT CHECK (alert_type IN ('medication_missed', 'health_deterioration', 'emergency', 'appointment', 'checkin_missed', 'risk_flag')),
  severity TEXT DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  title TEXT,
  message TEXT,
  notify_family BOOLEAN DEFAULT false,
  is_resolved BOOLEAN DEFAULT false,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Health trends
CREATE TABLE health_trends (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  trend_date DATE DEFAULT CURRENT_DATE,
  overall_wellness_score INTEGER,
  symptom_frequency INTEGER DEFAULT 0,
  medication_adherence_pct DECIMAL,
  mood_avg DECIMAL,
  pain_avg DECIMAL,
  sleep_avg DECIMAL,
  insights JSONB DEFAULT '[]',
  patterns JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Community symptom aggregates
CREATE TABLE community_symptoms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  region TEXT NOT NULL,
  symptom_type TEXT,
  count INTEGER DEFAULT 0,
  trend_direction TEXT CHECK (trend_direction IN ('increasing', 'stable', 'decreasing')),
  period_start DATE,
  period_end DATE,
  severity_avg DECIMAL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Emergency events
CREATE TABLE emergency_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  event_type TEXT,
  latitude DECIMAL,
  longitude DECIMAL,
  symptoms_noted JSONB DEFAULT '[]',
  contacts_notified JSONB DEFAULT '[]',
  resolved BOOLEAN DEFAULT false,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Achievements / gamification
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_type TEXT,
  title TEXT,
  description TEXT,
  badge_icon TEXT,
  earned_at TIMESTAMPTZ DEFAULT NOW()
);

-- Health streaks
CREATE TABLE health_streaks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  streak_type TEXT,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_activity_date DATE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE medications ENABLE ROW LEVEL SECURITY;
ALTER TABLE medication_adherence ENABLE ROW LEVEL SECURITY;
ALTER TABLE symptom_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE body_map_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE voice_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctor_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminder_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminder_call_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_trends ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_symptoms ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_streaks ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

-- RLS Policies for family_members
CREATE POLICY "select_family_members" ON family_members FOR SELECT
  TO authenticated USING (auth.uid() = user_id OR auth.uid() = dependent_id);
CREATE POLICY "insert_family_members" ON family_members FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_family_members" ON family_members FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- RLS Policies for medications
CREATE POLICY "select_own_medications" ON medications FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_medications" ON medications FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_medications" ON medications FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_medications" ON medications FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- RLS Policies for medication_adherence
CREATE POLICY "select_own_adherence" ON medication_adherence FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_adherence" ON medication_adherence FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_adherence" ON medication_adherence FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- RLS Policies for symptom_logs
CREATE POLICY "select_own_symptoms" ON symptom_logs FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_symptoms" ON symptom_logs FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_symptoms" ON symptom_logs FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_symptoms" ON symptom_logs FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- RLS Policies for body_map_entries
CREATE POLICY "select_own_bodymaps" ON body_map_entries FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_bodymaps" ON body_map_entries FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_bodymaps" ON body_map_entries FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- RLS Policies for daily_checkins
CREATE POLICY "select_own_checkins" ON daily_checkins FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_checkins" ON daily_checkins FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_checkins" ON daily_checkins FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- RLS Policies for voice_conversations
CREATE POLICY "select_own_conversations" ON voice_conversations FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_conversations" ON voice_conversations FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- RLS Policies for appointments
CREATE POLICY "select_own_appointments" ON appointments FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_appointments" ON appointments FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_appointments" ON appointments FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_appointments" ON appointments FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- RLS Policies for doctor_reports
CREATE POLICY "select_own_reports" ON doctor_reports FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_reports" ON doctor_reports FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_reports" ON doctor_reports FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- RLS Policies for reminder_schedules
CREATE POLICY "select_own_reminders" ON reminder_schedules FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_reminders" ON reminder_schedules FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_reminders" ON reminder_schedules FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_reminders" ON reminder_schedules FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- RLS Policies for reminder_call_logs
CREATE POLICY "select_own_calllogs" ON reminder_call_logs FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_calllogs" ON reminder_call_logs FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- RLS Policies for health_alerts
CREATE POLICY "select_own_alerts" ON health_alerts FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_alerts" ON health_alerts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_alerts" ON health_alerts FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- RLS Policies for health_trends
CREATE POLICY "select_own_trends" ON health_trends FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_trends" ON health_trends FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- RLS Policies for community_symptoms (read-only for authenticated)
CREATE POLICY "select_community_symptoms" ON community_symptoms FOR SELECT
  TO authenticated USING (true);

-- RLS Policies for emergency_events
CREATE POLICY "select_own_emergencies" ON emergency_events FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_emergencies" ON emergency_events FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_emergencies" ON emergency_events FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- RLS Policies for achievements
CREATE POLICY "select_own_achievements" ON achievements FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_achievements" ON achievements FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- RLS Policies for health_streaks
CREATE POLICY "select_own_streaks" ON health_streaks FOR SELECT
  TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "insert_own_streaks" ON health_streaks FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_streaks" ON health_streaks FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX idx_symptom_logs_user ON symptom_logs(user_id);
CREATE INDEX idx_daily_checkins_user ON daily_checkins(user_id);
CREATE INDEX idx_health_trends_user ON health_trends(user_id);
CREATE INDEX idx_community_symptoms_region ON community_symptoms(region);
CREATE INDEX idx_health_alerts_user ON health_alerts(user_id);
CREATE INDEX idx_medications_user ON medications(user_id);
CREATE INDEX idx_appointments_user ON appointments(user_id);
