export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Nantinya, di sinilah logika untuk memanggil API SPLP diletakkan.
  // Contoh: const splpData = await axios.get('URL_SPLP', { headers: { 'Authorization': `Bearer ${process.env.SPLP_TOKEN}` } })
  // Lalu: return res.status(200).json(splpData.data);

  // Untuk sementara, kita mengembalikan data DUMMY
  const mockData = [
    {
      id_data_badan_usaha: 'BU-2023-0001',
      nik_pengusaha: '6403012304950001',
      nama_pengusaha: 'Budi Santoso',
      nib: '1234567890123',
      jenis_kelamin: 'Laki-laki',
      is_disabilitas: false,
      tanggal_lahir: '1985-04-23',
      prov_pengusaha: 'KALIMANTAN TIMUR',
      kab_pengusaha: 'KAB. BERAU',
      kec_pengusaha: 'TANJUNG REDEB',
      kel_pengusaha: 'TANJUNG REDEB',
      alamat_pengusaha: 'Jl. Pemuda No 10',
      rt_pengusaha: '005',
      rw_pengusaha: '002',
      kontak_hp: '081234567890',
      pendidikan_formal: 'SMA',
      
      nama_usaha: 'Kopi Kenangan Senja',
      kegiatan_utama: 'Warung Kopi dan Cemilan',
      produk_utama: 'Es Kopi Susu',
      kategori_kbli: 'I - PENYEDIAAN AKOMODASI DAN PENYEDIAAN MAKAN MINUM',
      kode_kbli: '56303 - KEDAI MINUMAN',
      status_badan_usaha: 'Perorangan',
      modal_pendirian: 5000000,
      bulan_mulai_operasi: 6,
      tahun_mulai_operasi: 2020,
      
      prov_usaha: 'KALIMANTAN TIMUR',
      kab_usaha: 'KAB. BERAU',
      kec_usaha: 'TANJUNG REDEB',
      kel_usaha: 'TANJUNG REDEB',
      alamat_usaha: 'Jl. SA Maulana',
      rt_usaha: '001',
      rw_usaha: '003',
      foto_usaha: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80',
      alamat_latitude: 2.1561,
      alamat_longitude: 117.4878,
      
      tk_dibayar_laki: 2,
      tk_dibayar_perempuan: 1,
      tk_dibayar_disabil_laki: 0,
      tk_dibayar_disabil_perempuan: 0,
      tk_not_dibayar_laki: 1,
      tk_not_dibayar_perempuan: 0,
      tk_not_dibayar_disabil_laki: 0,
      tk_not_dibayar_disabil_perempua: 0,
      
      skala_usaha: 'Mikro',
      omzet_tahunan: 150000000,
      asset: 25000000
    },
    {
      id_data_badan_usaha: 'BU-2023-0002',
      nik_pengusaha: '6403021107900002',
      nama_pengusaha: 'Siti Aminah',
      nib: '9876543210987',
      jenis_kelamin: 'Perempuan',
      is_disabilitas: false,
      tanggal_lahir: '1990-07-11',
      prov_pengusaha: 'KALIMANTAN TIMUR',
      kab_pengusaha: 'KAB. BERAU',
      kec_pengusaha: 'SAMBALIUNG',
      kel_pengusaha: 'SAMBALIUNG',
      alamat_pengusaha: 'Jl. Milono',
      rt_pengusaha: '012',
      rw_pengusaha: '001',
      kontak_hp: '085311223344',
      pendidikan_formal: 'S1',
      
      nama_usaha: 'Butik Muslimah Berau',
      kegiatan_utama: 'Penjualan Pakaian Muslim dan Aksesoris',
      produk_utama: 'Gamis dan Hijab',
      kategori_kbli: 'G - PERDAGANGAN BESAR DAN ECERAN; REPARASI MOBIL DAN SEPEDA MOTOR',
      kode_kbli: '47711 - PERDAGANGAN ECERAN PAKAIAN',
      status_badan_usaha: 'Perorangan',
      modal_pendirian: 20000000,
      bulan_mulai_operasi: 1,
      tahun_mulai_operasi: 2018,
      
      prov_usaha: 'KALIMANTAN TIMUR',
      kab_usaha: 'KAB. BERAU',
      kec_usaha: 'SAMBALIUNG',
      kel_usaha: 'SAMBALIUNG',
      alamat_usaha: 'Jl. Milono Ruko No 5',
      rt_usaha: '012',
      rw_usaha: '001',
      foto_usaha: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80',
      alamat_latitude: 2.1450,
      alamat_longitude: 117.4950,
      
      tk_dibayar_laki: 0,
      tk_dibayar_perempuan: 3,
      tk_dibayar_disabil_laki: 0,
      tk_dibayar_disabil_perempuan: 0,
      tk_not_dibayar_laki: 0,
      tk_not_dibayar_perempuan: 1,
      tk_not_dibayar_disabil_laki: 0,
      tk_not_dibayar_disabil_perempua: 0,
      
      skala_usaha: 'Mikro',
      omzet_tahunan: 350000000,
      asset: 75000000
    },
    {
      id_data_badan_usaha: 'BU-2023-0003',
      nik_pengusaha: '6403050505800003',
      nama_pengusaha: 'Arif Rahman',
      nib: '5556667778889',
      jenis_kelamin: 'Laki-laki',
      is_disabilitas: false,
      tanggal_lahir: '1980-05-05',
      prov_pengusaha: 'KALIMANTAN TIMUR',
      kab_pengusaha: 'KAB. BERAU',
      kec_pengusaha: 'GUNUNG TABUR',
      kel_pengusaha: 'GUNUNG TABUR',
      alamat_pengusaha: 'Jl. Kuran',
      rt_pengusaha: '003',
      rw_pengusaha: '004',
      kontak_hp: '081998877665',
      pendidikan_formal: 'SMA',
      
      nama_usaha: 'Bengkel Motor Maju Jaya',
      kegiatan_utama: 'Reparasi dan Servis Sepeda Motor',
      produk_utama: 'Jasa Servis dan Sparepart',
      kategori_kbli: 'G - PERDAGANGAN BESAR DAN ECERAN; REPARASI MOBIL DAN SEPEDA MOTOR',
      kode_kbli: '45407 - REPARASI DAN PERAWATAN SEPEDA MOTOR',
      status_badan_usaha: 'CV',
      modal_pendirian: 50000000,
      bulan_mulai_operasi: 10,
      tahun_mulai_operasi: 2015,
      
      prov_usaha: 'KALIMANTAN TIMUR',
      kab_usaha: 'KAB. BERAU',
      kec_usaha: 'GUNUNG TABUR',
      kel_usaha: 'GUNUNG TABUR',
      alamat_usaha: 'Jl. Poros Berau-Bulungan Km 2',
      rt_usaha: '001',
      rw_usaha: '002',
      foto_usaha: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=500&q=80',
      alamat_latitude: 2.1800,
      alamat_longitude: 117.4700,
      
      tk_dibayar_laki: 5,
      tk_dibayar_perempuan: 1,
      tk_dibayar_disabil_laki: 1,
      tk_dibayar_disabil_perempuan: 0,
      tk_not_dibayar_laki: 0,
      tk_not_dibayar_perempuan: 0,
      tk_not_dibayar_disabil_laki: 0,
      tk_not_dibayar_disabil_perempua: 0,
      
      skala_usaha: 'Kecil',
      omzet_tahunan: 2500000000,
      asset: 450000000
    }
  ];

  return res.status(200).json(mockData);
}
