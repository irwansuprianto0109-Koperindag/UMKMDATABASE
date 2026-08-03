export interface UmkmData {
  id_data_badan_usaha: string;
  nik_pengusaha: string;
  nama_pengusaha: string;
  nib: string;
  jenis_kelamin: 'Laki-laki' | 'Perempuan' | string;
  is_disabilitas: boolean;
  tanggal_lahir: string;
  prov_pengusaha: string;
  kab_pengusaha: string;
  kec_pengusaha: string;
  kel_pengusaha: string;
  alamat_pengusaha: string;
  rt_pengusaha: string;
  rw_pengusaha: string;
  kontak_hp: string;
  pendidikan_formal: string;
  
  nama_usaha: string;
  kegiatan_utama: string;
  produk_utama: string;
  kategori_kbli: string;
  kode_kbli: string;
  status_badan_usaha: string;
  modal_pendirian: number;
  bulan_mulai_operasi: number;
  tahun_mulai_operasi: number;
  
  prov_usaha: string;
  kab_usaha: string;
  kec_usaha: string;
  kel_usaha: string;
  alamat_usaha: string;
  rt_usaha: string;
  rw_usaha: string;
  foto_usaha: string | null;
  alamat_latitude: number;
  alamat_longitude: number;
  
  tk_dibayar_laki: number;
  tk_dibayar_perempuan: number;
  tk_dibayar_disabil_laki: number;
  tk_dibayar_disabil_perempuan: number;
  tk_not_dibayar_laki: number;
  tk_not_dibayar_perempuan: number;
  tk_not_dibayar_disabil_laki: number;
  tk_not_dibayar_disabil_perempua: number;
  
  skala_usaha: 'Mikro' | 'Kecil' | 'Menengah' | 'Besar' | string;
  omzet_tahunan: number;
  asset: number;
}
