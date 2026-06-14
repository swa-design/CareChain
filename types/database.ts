export type UserRole = 'patient' | 'family' | 'caregiver' | 'doctor' | 'health_worker' | 'admin';

export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical';

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  date_of_birth: string | null;
  gender: string | null;
  language: string;
  role: UserRole;
  health_score: number;
  profile_image_url: string | null;
  emergency_contacts: EmergencyContact[];
  created_at: string;
  updated_at: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

export interface FamilyMember {
  id: string;
  user_id: string;
  relationship: string;
  dependent_id: string;
  can_view_reports: boolean;
  can_receive_alerts: boolean;
  dependent?: Profile;
}

export interface Medication {
  id: string;
  user_id: string;
  name: string;
  dosage: string | null;
  frequency: string | null;
  times: string[];
  start_date: string | null;
  end_date: string | null;
  notes: string | null;
  is_active: boolean;
  created_at: string;
}

export interface MedicationAdherence {
  id: string;
  user_id: string;
  medication_id: string;
  scheduled_time: string;
  taken_at: string | null;
  status: 'pending' | 'taken' | 'missed' | 'skipped';
  notes: string | null;
  medication?: Medication;
}

export interface SymptomLog {
  id: string;
  user_id: string;
  symptoms: Symptom[];
  voice_transcript: string | null;
  original_language: string | null;
  clinical_summary: string | null;
  severity: number;
  duration: string | null;
  triggers: string[];
  body_parts: string[];
  risk_level: RiskLevel;
  emotion_signals: EmotionSignal[];
  ai_insights: AIInsight[];
  doctor_report_id: string | null;
  created_at: string;
}

export interface Symptom {
  name: string;
  severity: number;
  duration?: string;
  trigger?: string;
  bodyPart?: string;
}

export interface EmotionSignal {
  emotion: string;
  confidence: number;
  timestamp: string;
}

export interface AIInsight {
  type: string;
  message: string;
  confidence: number;
}

export interface BodyMapEntry {
  id: string;
  user_id: string;
  symptom_log_id: string | null;
  body_part: string;
  body_view: 'front' | 'back' | 'side';
  body_type: 'male' | 'female';
  symptom_type: string;
  severity: number;
  notes: string | null;
  created_at: string;
}

export interface DailyCheckIn {
  id: string;
  user_id: string;
  checkin_date: string;
  mood: number | null;
  pain_level: number | null;
  sleep_hours: number | null;
  water_glasses: number | null;
  exercise_minutes: number | null;
  medication_adherence_score: number | null;
  voice_transcript: string | null;
  ai_insights: AIInsight[];
  risk_flags: string[];
  created_at: string;
}

export interface VoiceConversation {
  id: string;
  user_id: string;
  symptom_log_id: string | null;
  conversation_type: 'symptom' | 'checkin' | 'reminder' | 'general';
  messages: ConversationMessage[];
  detected_emotions: EmotionSignal[];
  urgency_detected: boolean;
  created_at: string;
}

export interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  audio_url?: string;
}

export interface Appointment {
  id: string;
  user_id: string;
  doctor_name: string | null;
  doctor_specialty: string | null;
  hospital_clinic: string | null;
  appointment_date: string;
  type: string;
  notes: string | null;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  reminder_sent: boolean;
  created_at: string;
}

export interface DoctorReport {
  id: string;
  user_id: string;
  symptom_log_ids: string[];
  clinical_summary: string | null;
  health_timeline: HealthTimelineEntry[];
  risk_assessment: RiskAssessment | null;
  medication_summary: MedicationSummary[];
  trends_summary: TrendSummary[];
  recommendations: string[];
  generated_at: string;
  shared_with: string[];
  pdf_url: string | null;
  qr_code_url: string | null;
}

export interface HealthTimelineEntry {
  date: string;
  event: string;
  type: 'symptom' | 'medication' | 'appointment' | 'checkin';
}

export interface RiskAssessment {
  overall_risk: RiskLevel;
  factors: string[];
 Recommendations: string[];
}

export interface MedicationSummary {
  name: string;
  adherence_rate: number;
  missed_doses: number;
}

export interface TrendSummary {
  metric: string;
  trend: 'improving' | 'stable' | 'declining';
  change_percentage: number;
}

export interface ReminderSchedule {
  id: string;
  user_id: string;
  reminder_type: 'medication' | 'appointment' | 'checkup' | 'vaccination' | 'checkin';
  title: string;
  description: string | null;
  scheduled_time: string;
  repeat_pattern: string | null;
  is_active: boolean;
  call_enabled: boolean;
  created_at: string;
}

export interface ReminderCallLog {
  id: string;
  user_id: string;
  reminder_schedule_id: string | null;
  call_time: string;
  call_duration_seconds: number | null;
  transcript: string | null;
  detected_emotions: EmotionSignal[];
  emergency_detected: boolean;
  response_summary: string | null;
  created_at: string;
}

export interface HealthAlert {
  id: string;
  user_id: string;
  alert_type: 'medication_missed' | 'health_deterioration' | 'emergency' | 'appointment' | 'checkin_missed' | 'risk_flag';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  notify_family: boolean;
  is_resolved: boolean;
  resolved_at: string | null;
  created_at: string;
}

export interface HealthTrend {
  id: string;
  user_id: string;
  trend_date: string;
  overall_wellness_score: number | null;
  symptom_frequency: number;
  medication_adherence_pct: number | null;
  mood_avg: number | null;
  pain_avg: number | null;
  sleep_avg: number | null;
  insights: AIInsight[];
  patterns: HealthPattern[];
  created_at: string;
}

export interface HealthPattern {
  pattern: string;
  correlation: number;
  description: string;
}

export interface CommunitySymptom {
  id: string;
  region: string;
  symptom_type: string;
  count: number;
  trend_direction: 'increasing' | 'stable' | 'decreasing';
  period_start: string;
  period_end: string;
  severity_avg: number;
  created_at: string;
}

export interface EmergencyEvent {
  id: string;
  user_id: string;
  event_type: string;
  latitude: number | null;
  longitude: number | null;
  symptoms_noted: string[];
  contacts_notified: string[];
  resolved: boolean;
  resolved_at: string | null;
  created_at: string;
}

export interface Achievement {
  id: string;
  user_id: string;
  achievement_type: string;
  title: string;
  description: string;
  badge_icon: string;
  earned_at: string;
}

export interface HealthStreak {
  id: string;
  user_id: string;
  streak_type: string;
  current_streak: number;
  longest_streak: number;
  last_activity_date: string;
  updated_at: string;
}
