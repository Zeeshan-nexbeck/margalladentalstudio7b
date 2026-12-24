/*
# Create appointment requests and contact messages tables

1. New Tables
- `appointment_requests`: submissions from the website booking form.
  - `id` (uuid, primary key)
  - `name` (text, not null) - patient full name
  - `email` (text, not null) - reply email
  - `phone` (text, not null) - contact phone
  - `service` (text) - treatment the patient is interested in
  - `preferred_date` (text) - preferred appointment date (free text)
  - `preferred_time` (text) - preferred time of day
  - `message` (text) - anything else the patient wants to share
  - `created_at` (timestamptz, default now)
- `contact_messages`: general enquiries from the contact page.
  - `id` (uuid, primary key)
  - `name` (text, not null)
  - `email` (text, not null)
  - `subject` (text)
  - `message` (text, not null)
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on both tables.
- Single-tenant marketing site with no sign-in: policies target `anon, authenticated`.
- INSERT-only policies so visitors can submit forms but nobody can read, change or
  delete submissions through the public API (staff would read via the service role).
- Grant INSERT only - no read access is exposed.

3. Notes
- No user_id columns: the site has no accounts.
- Phone/date stored as text on purpose: they are free-form human inputs, not strict types.
*/

CREATE TABLE IF NOT EXISTS appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text,
  preferred_date text,
  preferred_time text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE appointment_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON appointment_requests TO anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_appointment_requests" ON appointment_requests;
CREATE POLICY "anon_insert_appointment_requests"
ON appointment_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
