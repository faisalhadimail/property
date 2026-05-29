-- =============================================
-- SETUP SUPABASE DATABASE FOR PROPERTIHUB
-- =============================================
-- Instructions:
-- 1. Open your Supabase project: https://supabase.com/dashboard/project/cnzlvdgjobntlzdtbmsp
-- 2. Go to SQL Editor
-- 3. Copy and paste this entire script
-- 4. Click "Run" to execute
-- =============================================

-- Drop existing tables if they exist (FRESH START)
DROP TABLE IF EXISTS Visitor CASCADE;
DROP TABLE IF EXISTS AdminUser CASCADE;

-- Create AdminUser table
CREATE TABLE AdminUser (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  role TEXT DEFAULT 'admin',
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updatedAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Visitor (Leads) table
CREATE TABLE Visitor (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE DEFAULT CURRENT_DATE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  type TEXT,
  building TEXT,
  location TEXT,
  dp TEXT,
  promo TEXT,
  status TEXT DEFAULT 'Baru',
  notes TEXT,
  interest TEXT,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updatedAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_visitor_created_at ON Visitor(createdAt DESC);
CREATE INDEX idx_visitor_status ON Visitor(status);
CREATE INDEX idx_adminuser_username ON AdminUser(username);

-- =============================================
-- SEED DATA
-- =============================================

-- Insert default admin user
INSERT INTO AdminUser (username, password, name, email, role)
VALUES ('admin', 'admin123', 'Super Admin', 'admin@example.com', 'superadmin');

-- Insert additional admin users
INSERT INTO AdminUser (username, password, name, email, role)
VALUES
  ('marketing', 'marketing123', 'Marketing Team', 'marketing@example.com', 'admin'),
  ('sales', 'sales123', 'Sales Team', 'sales@example.com', 'admin');

-- Insert sample visitors/leads
INSERT INTO Visitor (name, phone, email, type, building, location, status, notes, interest)
VALUES
  ('Budi Santoso', '081234567890', 'budi@email.com', 'Rumah', '90m²', 'Jakarta Selatan', 'Baru', 'Lead dari website', 'Rumah Minimalis'),
  ('Siti Rahayu', '081234567891', 'siti@email.com', 'Apartemen', '2BR', 'Jakarta Pusat', 'Follow Up', 'Ingin info unit 2BR', 'Apartemen Mewah'),
  ('Andi Wijaya', '081234567892', 'andi@email.com', 'Rumah', '120m²', 'Bogor', 'Hot Lead', 'Siap KPR, survey minggu depan', 'Cluster Family'),
  ('Dewi Lestari', '081234567893', 'dewi@email.com', 'Ruko', '2 Lantai', 'Bandung', 'Closing', 'Booking fee sudah dibayarkan', 'Ruko Komersial'),
  ('Eko Pratama', '081234567894', 'eko@email.com', 'Tanah', '200m²', 'Bekasi', 'Baru', 'Cari lokasi strategis dekat tol', 'Tanah Kavling');

-- =============================================
-- ENABLE ROW LEVEL SECURITY (RLS) - OPTIONAL
-- Uncomment these lines if you want to enable RLS
-- =============================================

-- ALTER TABLE AdminUser ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE Visitor ENABLE ROW LEVEL SECURITY;

-- Create policies for AdminUser
-- CREATE POLICY "AdminUsers can be read by all authenticated users"
--   ON AdminUser FOR SELECT
--   TO authenticated
--   USING (true);

-- CREATE POLICY "AdminUsers can be inserted by superadmins"
--   ON AdminUser FOR INSERT
--   TO authenticated
--   WITH CHECK (
--     EXISTS (
--       SELECT 1 FROM AdminUser
--       WHERE AdminUser.username = auth.uid() AND AdminUser.role = 'superadmin'
--     )
--   );

-- Create policies for Visitor
-- CREATE POLICY "Visitors can be read by all authenticated users"
--   ON Visitor FOR SELECT
--   TO authenticated
--   USING (true);

-- CREATE POLICY "Visitors can be inserted by all authenticated users"
--   ON Visitor FOR INSERT
--   TO authenticated
--   WITH CHECK (true);

-- =============================================
-- VERIFICATION QUERIES
-- Run these to verify the setup
-- =============================================

-- Check AdminUser table
-- SELECT * FROM AdminUser;

-- Check Visitor table
-- SELECT * FROM Visitor ORDER BY createdAt DESC;

-- Check counts
-- SELECT 'AdminUser' as table_name, COUNT(*) as row_count FROM AdminUser
-- UNION ALL
-- SELECT 'Visitor', COUNT(*) FROM Visitor;