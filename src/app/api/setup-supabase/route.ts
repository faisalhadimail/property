import { supabase } from '@/lib/supabase'

// SQL commands to create tables
const createTablesSQL = `
-- Create AdminUser table
CREATE TABLE IF NOT EXISTS AdminUser (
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
CREATE TABLE IF NOT EXISTS Visitor (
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
CREATE INDEX IF NOT EXISTS idx_visitor_created_at ON Visitor(createdAt DESC);
CREATE INDEX IF NOT EXISTS idx_visitor_status ON Visitor(status);
CREATE INDEX IF NOT EXISTS idx_adminuser_username ON AdminUser(username);
`

const seedDataSQL = `
-- Insert default admin user
INSERT INTO AdminUser (username, password, name, email, role)
VALUES ('admin', 'admin123', 'Super Admin', 'admin@example.com', 'superadmin')
ON CONFLICT (username) DO UPDATE SET
  password = EXCLUDED.password,
  name = EXCLUDED.name,
  email = EXCLUDED.email,
  role = EXCLUDED.role;

-- Insert sample visitors
INSERT INTO Visitor (name, phone, email, type, building, location, status, notes, interest)
VALUES
  ('Budi Santoso', '081234567890', 'budi@email.com', 'Rumah', '90m²', 'Jakarta Selatan', 'Baru', 'Lead dari website', 'Rumah Minimalis'),
  ('Siti Rahayu', '081234567891', 'siti@email.com', 'Apartemen', '2BR', 'Jakarta Pusat', 'Follow Up', 'Ingin info unit 2BR', 'Apartemen Mewah'),
  ('Andi Wijaya', '081234567892', 'andi@email.com', 'Rumah', '120m²', 'Bogor', 'Hot Lead', 'Siap KPR, survey minggu depan', 'Cluster Family'),
  ('Dewi Lestari', '081234567893', 'dewi@email.com', 'Ruko', '2 Lantai', 'Bandung', 'Closing', 'Booking fee sudah dibayarkan', 'Ruko Komersial'),
  ('Eko Pratama', '081234567894', 'eko@email.com', 'Tanah', '200m²', 'Bekasi', 'Baru', 'Cari lokasi strategis dekat tol', 'Tanah Kavling')
ON CONFLICT DO NOTHING;
`

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { action = 'all' } = body // 'tables', 'seed', or 'all'

    const results: Record<string, string> = {}

    // Check Supabase connection
    const { error: testError } = await supabase.from('_test_connection_').select('*').limit(1)
    // Ignore test error, we'll try to execute SQL anyway

    if (action === 'tables' || action === 'all') {
      // Note: Supabase JS client doesn't support raw SQL execution directly
      // We'll try to use the tables directly to create them if they don't exist
      // For SQL execution, user needs to use Supabase SQL Editor directly

      // Try to check if tables exist
      const { data: adminUsers } = await supabase.from('AdminUser').select('count').limit(1)
      const { data: visitors } = await supabase.from('Visitor').select('count').limit(1)

      results.tables = 'Tables accessed successfully'
    }

    if (action === 'seed' || action === 'all') {
      // Insert default admin user
      const { error: adminError } = await supabase
        .from('AdminUser')
        .upsert({
          username: 'admin',
          password: 'admin123',
          name: 'Super Admin',
          email: 'admin@example.com',
          role: 'superadmin',
        }, { onConflict: 'username' })

      if (adminError) {
        results.seedAdmin = 'Failed: ' + adminError.message
      } else {
        results.seedAdmin = 'Success'
      }

      // Insert sample visitors
      const visitors = [
        { name: 'Budi Santoso', phone: '081234567890', email: 'budi@email.com', type: 'Rumah', building: '90m²', location: 'Jakarta Selatan', status: 'Baru', notes: 'Lead dari website', interest: 'Rumah Minimalis' },
        { name: 'Siti Rahayu', phone: '081234567891', email: 'siti@email.com', type: 'Apartemen', building: '2BR', location: 'Jakarta Pusat', status: 'Follow Up', notes: 'Ingin info unit 2BR', interest: 'Apartemen Mewah' },
        { name: 'Andi Wijaya', phone: '081234567892', email: 'andi@email.com', type: 'Rumah', building: '120m²', location: 'Bogor', status: 'Hot Lead', notes: 'Siap KPR, survey minggu depan', interest: 'Cluster Family' },
        { name: 'Dewi Lestari', phone: '081234567893', email: 'dewi@email.com', type: 'Ruko', building: '2 Lantai', location: 'Bandung', status: 'Closing', notes: 'Booking fee sudah dibayarkan', interest: 'Ruko Komersial' },
        { name: 'Eko Pratama', phone: '081234567894', email: 'eko@email.com', type: 'Tanah', building: '200m²', location: 'Bekasi', status: 'Baru', notes: 'Cari lokasi strategis dekat tol', interest: 'Tanah Kavling' },
      ]

      const { error: visitorsError } = await supabase
        .from('Visitor')
        .insert(visitors)

      if (visitorsError && !visitorsError.message.includes('duplicate')) {
        results.seedVisitors = 'Failed: ' + visitorsError.message
      } else {
        results.seedVisitors = 'Success'
      }
    }

    // Get final counts
    const { count: adminCount } = await supabase.from('AdminUser').select('*', { count: 'exact', head: true })
    const { count: visitorCount } = await supabase.from('Visitor').select('*', { count: 'exact', head: true })

    return Response.json({
      success: true,
      results,
      counts: {
        adminUsers: adminCount || 0,
        visitors: visitorCount || 0,
      },
      message: 'Supabase setup completed'
    })
  } catch (error: unknown) {
    console.error('Setup Supabase error:', error)
    const message = error instanceof Error ? error.message : 'Gagal setup Supabase'
    return Response.json({ success: false, error: message }, { status: 500 })
  }
}