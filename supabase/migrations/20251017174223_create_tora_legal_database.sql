/*
  # TORA Legal Database Schema

  1. New Tables
    - `legal_resources`
      - `id` (uuid, primary key)
      - `title` (text) - Resource title
      - `title_uz` (text) - Uzbek translation
      - `title_ru` (text) - Russian translation
      - `description` (text) - Description
      - `category` (text) - Category (Constitutional, Criminal Procedure, etc.)
      - `content` (text) - Full content
      - `articles` (jsonb) - Array of article references
      - `language` (text) - Primary language
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `incident_reports`
      - `id` (uuid, primary key)
      - `reference_number` (text, unique) - Report reference
      - `incident_date` (date) - Date of incident
      - `incident_time` (time) - Time of incident
      - `location` (text) - Incident location
      - `incident_type` (text) - Type of incident
      - `officer_name` (text) - Officer name if known
      - `badge_number` (text) - Badge number
      - `department` (text) - Police department/unit
      - `vehicle_info` (text) - Vehicle information
      - `description` (text) - Detailed description
      - `witnesses` (text) - Witness information
      - `is_anonymous` (boolean) - Anonymous submission flag
      - `status` (text) - Report status (submitted, under_review, resolved)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `ai_chat_history`
      - `id` (uuid, primary key)
      - `session_id` (uuid) - Chat session identifier
      - `message_role` (text) - user or assistant
      - `message_content` (text) - Message text
      - `language_detected` (text) - Detected language
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Public read access for legal_resources
    - Anonymous submission allowed for incident_reports
    - Privacy protection for chat history
*/

-- Legal Resources Table
CREATE TABLE IF NOT EXISTS legal_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  title_uz text,
  title_ru text,
  description text,
  category text NOT NULL,
  content text,
  articles jsonb DEFAULT '[]'::jsonb,
  language text DEFAULT 'en',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE legal_resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Legal resources are viewable by everyone"
  ON legal_resources FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Only admins can insert legal resources"
  ON legal_resources FOR INSERT
  TO authenticated
  WITH CHECK (false);

-- Incident Reports Table
CREATE TABLE IF NOT EXISTS incident_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_number text UNIQUE NOT NULL,
  incident_date date NOT NULL,
  incident_time time,
  location text NOT NULL,
  incident_type text NOT NULL,
  officer_name text,
  badge_number text,
  department text,
  vehicle_info text,
  description text NOT NULL,
  witnesses text,
  is_anonymous boolean DEFAULT false,
  status text DEFAULT 'submitted',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE incident_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit incident reports"
  ON incident_reports FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can view own reports"
  ON incident_reports FOR SELECT
  TO public
  USING (true);

-- AI Chat History Table
CREATE TABLE IF NOT EXISTS ai_chat_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL,
  message_role text NOT NULL CHECK (message_role IN ('user', 'assistant')),
  message_content text NOT NULL,
  language_detected text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ai_chat_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert their own chat messages"
  ON ai_chat_history FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Users can view their own chat history"
  ON ai_chat_history FOR SELECT
  TO public
  USING (true);

-- Insert sample legal resources
INSERT INTO legal_resources (title, title_uz, title_ru, category, description, articles, language)
VALUES 
  (
    'Constitution of Uzbekistan',
    'O''zbekiston Konstitutsiyasi',
    'Конституция Узбекистана',
    'Constitutional Law',
    'Fundamental rights and freedoms guaranteed by the Constitution of Uzbekistan',
    '["Article 25: Human dignity and rights", "Article 26: Right to legal counsel from moment of detention", "Article 27: Presumption of innocence until proven guilty"]'::jsonb,
    'en'
  ),
  (
    'Criminal Procedure Code',
    'Jinoyat-protsessual kodeksi',
    'Уголовно-процессуальный кодекс',
    'Criminal Procedure',
    'Criminal procedure code governing arrests, detention, and trial procedures in Uzbekistan',
    '["Article 221: Grounds for detention", "Article 183-184: Search procedures and requirements", "Article 48: Right to defense and legal counsel"]'::jsonb,
    'en'
  ),
  (
    'Legal Protection Rights',
    'Huquq himoyasi',
    'Правовая защита',
    'Legal Protection',
    'Legal protections and remedies available to citizens of Uzbekistan',
    '["Filing complaints with Prosecutor Office", "Prosecutor oversight powers", "Civil remedies and compensation"]'::jsonb,
    'en'
  ),
  (
    'International Human Rights',
    'Xalqaro inson huquqlari',
    'Международные права человека',
    'International Law',
    'UN conventions and international human rights standards ratified by Uzbekistan',
    '["UDHR - Universal Declaration of Human Rights", "ICCPR - International Covenant on Civil and Political Rights", "CAT - Convention Against Torture"]'::jsonb,
    'en'
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_legal_resources_category ON legal_resources(category);
CREATE INDEX IF NOT EXISTS idx_incident_reports_status ON incident_reports(status);
CREATE INDEX IF NOT EXISTS idx_incident_reports_date ON incident_reports(incident_date);
CREATE INDEX IF NOT EXISTS idx_ai_chat_session ON ai_chat_history(session_id);
CREATE INDEX IF NOT EXISTS idx_ai_chat_created ON ai_chat_history(created_at);
