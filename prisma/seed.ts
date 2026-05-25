import { db } from '../src/lib/db';

async function main() {
  // Agency
  await db.agency.upsert({
    where: { id: 'agency-1' },
    update: {},
    create: {
      id: 'agency-1',
      name: 'PropertiHub',
      phone: '081234567890',
      address: 'Jl. Sudirman No. 123, Jakarta Selatan',
      kprInterest: 5.5,
    },
  });

  // SEO
  await db.sEO.upsert({
    where: { id: 'seo-1' },
    update: {},
    create: {
      id: 'seo-1',
      frontendUrl: '',
      title: 'PropertiHub - Temukan Hunian Impian Anda',
      description: 'Platform pencarian properti terbaik untuk rumah, apartemen, dan tanah di Indonesia.',
      keywords: 'properti, rumah, apartemen, jual rumah, beli rumah, propertihub',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    },
  });

  // Property Types
  const types = [
    { id: 'pt-1', name: 'Rumah', icon: 'home', order: 0 },
    { id: 'pt-2', name: 'Apartemen', icon: 'building-2', order: 1 },
    { id: 'pt-3', name: 'Ruko', icon: 'building', order: 2 },
    { id: 'pt-4', name: 'Tanah', icon: 'trees', order: 3 },
    { id: 'pt-5', name: 'Villa', icon: 'tent', order: 4 },
  ];
  for (const t of types) {
    await db.propertyType.upsert({ where: { id: t.id }, update: {}, create: t });
  }

  // Locations (Kabupaten + Kecamatan)
  const locations = [
    { id: 'loc-1', kabupaten: 'Tangerang', kecamatan: JSON.stringify(['BSD City', 'Gading Serpong', 'Alam Sutera', 'Bintaro', 'Serpong', 'Cisauk']) },
    { id: 'loc-2', kabupaten: 'Bekasi', kecamatan: JSON.stringify(['Cikarang', 'Summarecon Bekasi', 'Jababeka', 'Harapan Indah', 'Bekasi Barat', 'Bekasi Timur']) },
    { id: 'loc-3', kabupaten: 'Bogor', kecamatan: JSON.stringify(['Sentul', 'Jungle Land', 'Pajajaran', 'Dramaga', 'Cibinong', 'Ciampea']) },
    { id: 'loc-4', kabupaten: 'Depok', kecamatan: JSON.stringify(['Margonda', 'Sawangan', 'Cimanggis', 'Limo', 'Beji', 'Pancoran Mas']) },
    { id: 'loc-5', kabupaten: 'Tangerang Selatan', kecamatan: JSON.stringify(['Serpong', 'Serpong Utara', 'Ciputat', 'Pamulang', 'Pondok Aren', 'Setu']) },
  ];
  for (const l of locations) {
    await db.location.upsert({ where: { id: l.id }, update: {}, create: l });
  }

  // Promos
  const promos = [
    { id: 'promo-1', badge: 'DISKON', title: 'Diskon DP 10%', subtitle: 'Potongan uang muka 10% untuk pembelian pertama' },
    { id: 'promo-2', badge: 'FREE BIAYA', title: 'Free Biaya KPR', subtitle: 'Bebas biaya proses KPR dan administrasi' },
    { id: 'promo-3', badge: 'BONUS', title: 'Bonus Furnitur', subtitle: 'Dapatkan furnitur lengkap gratis untuk unit tertentu' },
    { id: 'promo-4', badge: 'CICILAN', title: 'Cicilan Ringan', subtitle: 'Program cicilan mulai dari 2 juta per bulan' },
  ];
  for (const p of promos) {
    await db.promo.upsert({ where: { id: p.id }, update: {}, create: p });
  }

  // Agents
  const agents = [
    { id: 'agent-1', name: 'Budi Santoso', role: 'Senior Property Consultant', phone: '081234567001', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80' },
    { id: 'agent-2', name: 'Sari Dewi', role: 'Marketing Executive', phone: '081234567002', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80' },
    { id: 'agent-3', name: 'Ahmad Rizki', role: 'Property Advisor', phone: '081234567003', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80' },
  ];
  for (const a of agents) {
    await db.agent.upsert({ where: { id: a.id }, update: {}, create: a });
  }

  // Properties
  const properties = [
    {
      id: 'prop-1', title: 'Rumah Modern Minimalis BSD City', price: 850000000, dp: 85000000, allInCost: 950000000,
      kabupaten: 'Tangerang', kecamatan: 'BSD City', type: 'Rumah', buildingType: '45/72',
      description: 'Rumah modern minimalis di kawasan BSD City dengan desain kontemporer. Dilengkapi 2 kamar tidur, 1 kamar mandi, carport, dan taman depan. Lingkungan aman dengan keamanan 24 jam, dekat dengan fasilitas publik seperti mall, sekolah, dan rumah sakit.',
      images: JSON.stringify(['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80']),
      brochure: '', permalink: 'rumah-modern-minimalis-bsd-city', seoTitle: 'Rumah Modern Minimalis BSD City - Mulai 850 Juta', seoDesc: 'Dijual rumah modern minimalis di BSD City Tangerang. 2 kamar tidur, desain kontemporer, harga mulai 850 juta.', seoKeywords: 'rumah bsd, rumah minimalis bsd city, properti tangerang, rumah dijual bsd', seoAuto: true,
    },
    {
      id: 'prop-2', title: 'Apartemen Premium Alam Sutera', price: 1500000000, dp: 150000000, allInCost: 1650000000,
      kabupaten: 'Tangerang', kecamatan: 'Alam Sutera', type: 'Apartemen', buildingType: 'Studio / 1BR',
      description: 'Apartemen premium di kawasan Alam Sutera. Unit studio yang luas dengan pemandangan kota yang menakjubkan. Fasilitas lengkap: kolam renang, gym, sauna, function room, dan concierge 24 jam. Lokasi strategis dekat Living World Mall.',
      images: JSON.stringify(['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80']),
      brochure: '', permalink: 'apartemen-premium-alam-sutera', seoTitle: 'Apartemen Premium Alam Sutera Tangerang', seoDesc: 'Dijual apartemen premium di Alam Sutera Tangerang. Studio luas, pemandangan kota, fasilitas lengkap.', seoKeywords: 'apartemen alam sutera, apartemen tangerang, properti premium alam sutera', seoAuto: true,
    },
    {
      id: 'prop-3', title: 'Rumah Cluster Gading Serpong', price: 2500000000, dp: 500000000, allInCost: 2700000000,
      kabupaten: 'Tangerang', kecamatan: 'Gading Serpong', type: 'Rumah', buildingType: '80/120',
      description: 'Rumah mewah di kawasan eksklusif Gading Serpong. 3 kamar tidur, 3 kamar mandi, ruang keluarga luas, dapur bersih dan dapur kotor. Taman belakang yang asri dengan gazebo. Keamanan 24 jam dengan CCTV dan akses kartu.',
      images: JSON.stringify(['https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80']),
      brochure: '', permalink: 'rumah-cluster-gading-serpong', seoTitle: 'Rumah Cluster Gading Serpong Tangerang - 2.5 Miliar', seoDesc: 'Rumah mewah cluster di Gading Serpong Tangerang. 3 kamar tidur, taman, keamanan 24 jam.', seoKeywords: 'rumah gading serpong, rumah mewah tangerang, cluster gading serpong, properti gading serpong', seoAuto: true,
    },
    {
      id: 'prop-4', title: 'Ruko Strategis Ciputat', price: 1200000000, dp: 240000000, allInCost: 1300000000,
      kabupaten: 'Tangerang Selatan', kecamatan: 'Ciputat', type: 'Ruko', buildingType: '2 Lantai / 65m²',
      description: 'Ruko 2 lantai di lokasi strategis Ciputat. Cocok untuk usaha, kantor, atau investasi. Dekat dengan pasar modern, universitas, dan akses tol. Area parkir luas, listrik 2200W, air PDAM.',
      images: JSON.stringify(['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80']),
      brochure: '', permalink: 'ruko-strategis-ciputat', seoTitle: 'Ruko Strategis Ciputat Tangerang Selatan', seoDesc: 'Dijual ruko 2 lantai di Ciputat Tangerang Selatan. Lokasi strategis, cocok untuk usaha dan investasi.', seoKeywords: 'ruko ciputat, ruko dijual tangerang selatan, properti komersial ciputat', seoAuto: true,
    },
    {
      id: 'prop-5', title: 'Tanah Kavling Cikarang Bekasi', price: 350000000, dp: 35000000, allInCost: 380000000,
      kabupaten: 'Bekasi', kecamatan: 'Cikarang', type: 'Tanah', buildingType: '90m²',
      description: 'Tanah kavling di kawasan berkembang Cikarang. Luas 90m² dengan sertifikat SHM. Lingkungan sudah padat penduduk, dekat dengan kawasan industri dan fasilitas umum. Cocok untuk dibangun rumah tinggal atau investasi jangka panjang.',
      images: JSON.stringify(['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80']),
      brochure: '', permalink: 'tanah-kavling-cikarang-bekasi', seoTitle: 'Tanah Kavling Cikarang Bekasi - 350 Juta', seoDesc: 'Dijual tanah kavling di Cikarang Bekasi. Luas 90m², SHM, lokasi strategis dekat kawasan industri.', seoKeywords: 'tanah cikarang, tanah dijual bekasi, kavling cikarang, properti cikarang', seoAuto: true,
    },
    {
      id: 'prop-6', title: 'Villa Mewah Sentul Bogor', price: 3500000000, dp: 700000000, allInCost: 3800000000,
      kabupaten: 'Bogor', kecamatan: 'Sentul', type: 'Villa', buildingType: '200/300',
      description: 'Villa mewah di kawasan Sentul Bogor dengan pemandangan pegunungan yang memukau. 4 kamar tidur, 4 kamar mandi, kolam renang pribadi, taman tropis, dan ruang karaoke. Suasana sejuk dan asri, jauh dari kebisingan kota namun tetap mudah diakses.',
      images: JSON.stringify(['https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80']),
      brochure: '', permalink: 'villa-mewah-sentul-bogor', seoTitle: 'Villa Mewah Sentul Bogor - 3.5 Miliar', seoDesc: 'Villa mewah di Sentul Bogor. 4 kamar tidur, kolam renang pribadi, pemandangan pegunungan.', seoKeywords: 'villa sentul, villa bogor, properti mewah sentul, rumah mewah bogor', seoAuto: true,
    },
    {
      id: 'prop-7', title: 'Rumah Subsidi Summarecon Bekasi', price: 150000000, dp: 15000000, allInCost: 165000000,
      kabupaten: 'Bekasi', kecamatan: 'Summarecon Bekasi', type: 'Rumah', buildingType: '30/60',
      description: 'Rumah subsidi di kawasan Summarecon Bekasi. 2 kamar tidur, 1 kamar mandi. Skema FLPP dengan cicilan ringan. Dekat dengan fasilitas umum, angkutan umum, dan akses tol. Kesempatan emas memiliki rumah pertama!',
      images: JSON.stringify(['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80']),
      brochure: '', permalink: 'rumah-subsidi-summarecon-bekasi', seoTitle: 'Rumah Subsidi Summarecon Bekasi - 150 Juta', seoDesc: 'Rumah subsidi di Summarecon Bekasi. Skema FLPP, cicilan ringan, dekat fasilitas umum.', seoKeywords: 'rumah subsidi bekasi, rumah murah bekasi, FLPP summarecon, rumah pertama', seoAuto: true,
    },
    {
      id: 'prop-8', title: 'Apartemen Studio Pamulang', price: 450000000, dp: 45000000, allInCost: 490000000,
      kabupaten: 'Tangerang Selatan', kecamatan: 'Pamulang', type: 'Apartemen', buildingType: 'Studio / 24m²',
      description: 'Apartemen studio modern di Pamulang. Fully furnished dengan interior minimalis. Fasilitas: kolam renang, gym, laundry, minimarket. Lokasi dekat dengan Universitas Pamulang dan akses tol.',
      images: JSON.stringify(['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80']),
      brochure: '', permalink: 'apartemen-studio-pamulang', seoTitle: 'Apartemen Studio Pamulang Tangerang Selatan - 450 Juta', seoDesc: 'Dijual apartemen studio di Pamulang Tangerang Selatan. Fully furnished, fasilitas lengkap, dekat kampus.', seoKeywords: 'apartemen pamulang, studio tangerang selatan, apartemen murah pamulang', seoAuto: true,
    },
  ];
  for (const p of properties) {
    await db.property.upsert({ where: { id: p.id }, update: {}, create: p });
  }

  // Property-Promo links
  const propertyPromos = [
    { propertyId: 'prop-1', promoId: 'promo-1' },
    { propertyId: 'prop-1', promoId: 'promo-2' },
    { propertyId: 'prop-2', promoId: 'promo-2' },
    { propertyId: 'prop-2', promoId: 'promo-3' },
    { propertyId: 'prop-3', promoId: 'promo-4' },
    { propertyId: 'prop-6', promoId: 'promo-3' },
    { propertyId: 'prop-7', promoId: 'promo-1' },
    { propertyId: 'prop-7', promoId: 'promo-4' },
    { propertyId: 'prop-8', promoId: 'promo-2' },
  ];
  for (const pp of propertyPromos) {
    await db.propertyPromo.upsert({
      where: { propertyId_promoId: pp },
      update: {},
      create: pp,
    });
  }

  // Sample Visitors/Leads
  const visitors = [
    { id: 'v-1', date: new Date().toISOString().split('T')[0], name: 'Andi Pratama', phone: '081298765432', type: 'Rumah', building: '45/72', location: 'BSD City, Tangerang', dp: '85 Juta', promo: 'Diskon DP 10%', status: 'Baru' },
    { id: 'v-2', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], name: 'Maya Sari', phone: '085612345678', type: 'Apartemen', building: 'Studio', location: 'Alam Sutera, Tangerang', dp: '150 Juta', promo: 'Free Biaya KPR', status: 'Follow Up' },
    { id: 'v-3', date: new Date(Date.now() - 172800000).toISOString().split('T')[0], name: 'Rina Wati', phone: '087812345678', type: 'Rumah', building: '80/120', location: 'Gading Serpong, Tangerang', dp: '500 Juta', promo: '-', status: 'Hot Lead' },
    { id: 'v-4', date: new Date(Date.now() - 259200000).toISOString().split('T')[0], name: 'Doni Setiawan', phone: '081312345678', type: 'Tanah', building: '90m²', location: 'Cikarang, Bekasi', dp: '35 Juta', promo: '-', status: 'Baru' },
    { id: 'v-5', date: new Date(Date.now() - 345600000).toISOString().split('T')[0], name: 'Lisa Permata', phone: '082112345678', type: 'Villa', building: '200/300', location: 'Sentul, Bogor', dp: '700 Juta', promo: 'Bonus Furnitur', status: 'Closing' },
  ];
  for (const v of visitors) {
    await db.visitor.upsert({ where: { id: v.id }, update: {}, create: v });
  }

  // Default Admin User
  await db.adminUser.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      id: 'user-1',
      name: 'Super Admin',
      username: 'admin',
      password: 'admin123',
      role: 'superadmin',
    },
  });

  console.log('Seed data completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
