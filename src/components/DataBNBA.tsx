import { useState, useEffect, useMemo } from 'react';
import { fetchUmkmData } from '../services/api';
import type { UmkmData } from '../types/umkm';
import DetailUMKM from './DetailUMKM';
import { Search, Loader2, Store, Filter, Eye, ChevronLeft, ChevronRight, Diamond, Briefcase, Award } from 'lucide-react';

export default function DataBNBA() {
  const [data, setData] = useState<UmkmData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUmkm, setSelectedUmkm] = useState<UmkmData | null>(null);

  const formatNumber = (num: any) => {
    if (!num) return '0';
    return Number(num).toLocaleString('id-ID');
  };

  const stats = useMemo(() => {
    const total = data.length;
    const mikro = data.filter(d => d.skala_usaha === 'Mikro').length;
    const kecil = data.filter(d => d.skala_usaha === 'Kecil').length;
    const menengah = data.filter(d => d.skala_usaha === 'Menengah').length;
    return { total, mikro, kecil, menengah };
  }, [data]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const result = await fetchUmkmData();
        setData(result);
      } catch (error) {
        console.error("Gagal mengambil data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredData = data.filter(item => 
    item.nama_usaha.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.nama_pengusaha.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.nib.includes(searchQuery)
  );

  if (selectedUmkm) {
    return (
      <div className="animate-in fade-in zoom-in-95 duration-300">
        <DetailUMKM data={selectedUmkm} onBack={() => setSelectedUmkm(null)} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-12 animate-in fade-in duration-500">
      
      {/* Top Banner */}
      <div className="bg-[#193b58] text-white rounded-xl p-8 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-[400px] h-full opacity-5 pointer-events-none">
           <svg viewBox="0 0 400 200" className="w-full h-full fill-current">
             <path d="M50 0 C 150 100, 250 -50, 400 150 L 400 200 L 0 200 Z" />
             <circle cx="300" cy="50" r="40" />
           </svg>
        </div>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Selamat Datang di Sistem Informasi Data Tunggal UMKM (SIDT-UMKM)</h2>
          <h3 className="text-amber-400 font-semibold text-lg">Detail Data UMKM (BNBA)</h3>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-10">
        <div className="text-center mb-10">
          <h3 className="text-xl font-bold text-[#193b58]">Usaha Mikro, Kecil dan Menengah di KAB. BERAU, KALIMANTAN TIMUR</h3>
          <p className="text-sm text-slate-500 mt-3 max-w-4xl mx-auto leading-relaxed">
            Berdasarkan kriteria penjualan tahunan sebagaimana dimaksud dalam Pasal 35 ayat (5) Peraturan Pemerintah Nomor 7 Tahun 2021 tentang Kemudahan, Pelindungan, dan Pemberdayaan Koperasi serta UMKM
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="text-center">
            <h4 className="text-[#193b58] font-bold text-base mb-1">Total UMKM</h4>
            <p className="text-5xl font-black text-[#193b58] mb-1">
              {loading ? <Loader2 className="w-10 h-10 animate-spin mx-auto text-[#193b58]" /> : formatNumber(stats.total)}
            </p>
            <p className="text-sm text-slate-500">Unit Usaha</p>
            <p className="text-xs text-slate-400 mt-1">Data Real-time API</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Mikro */}
          <div className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-200 bg-white mb-5 shadow-sm">
                <Diamond className="w-4 h-4 text-orange-500" />
                <span className="text-orange-600 font-bold text-sm">Usaha Mikro</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-6 h-12">
                Unit usaha yang hasil penjualan tahunannya sampai dengan paling banyak Rp2.000.000.000 (dua miliar rupiah)
              </p>
              <p className="text-3xl font-black text-[#193b58]">{loading ? '-' : formatNumber(stats.mikro)}</p>
              <p className="text-xs text-slate-500 mt-1">Unit Usaha</p>
            </div>
          </div>
          {/* Kecil */}
          <div className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-200 bg-white mb-5 shadow-sm">
                <Briefcase className="w-4 h-4 text-blue-500" />
                <span className="text-blue-600 font-bold text-sm">Usaha Kecil</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-6 h-12">
                Unit usaha yang hasil penjualan tahunannya lebih dari Rp2.000.000.000 (dua miliar rupiah) sampai dengan paling banyak Rp15.000.000.000
              </p>
              <p className="text-3xl font-black text-[#193b58]">{loading ? '-' : formatNumber(stats.kecil)}</p>
              <p className="text-xs text-slate-500 mt-1">Unit Usaha</p>
            </div>
          </div>
          {/* Menengah */}
          <div className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-200 bg-white mb-5 shadow-sm">
                <Award className="w-4 h-4 text-purple-500" />
                <span className="text-purple-600 font-bold text-sm">Usaha Menengah</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-6 h-12">
                Unit usaha yang hasil penjualan tahunannya lebih dari Rp15.000.000.000 (lima belas miliar rupiah) sampai dengan paling banyak Rp50.000.000.000
              </p>
              <p className="text-3xl font-black text-[#193b58]">{loading ? '-' : formatNumber(stats.menengah)}</p>
              <p className="text-xs text-slate-500 mt-1">Unit Usaha</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-[#fdfdf5] rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        
        <div className="p-8 border-b border-slate-200">
          <h3 className="font-bold text-[#193b58] text-xl mb-2">Data UMKM By Name By Address</h3>
          <p className="text-sm text-slate-500 mb-8">Melihat detail data by name by address UMKM, Anda dapat melihat detailnya dengan mengklik ikon mata yang berada pada tabel dibawah ini.</p>
          
          <div className="flex justify-end gap-4">
            <div className="relative w-80">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Cari Berdasarkan Nama UMKM/NIK Pengusaha"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center text-slate-400 bg-white">
            <Loader2 className="w-10 h-10 animate-spin text-[#193b58] mb-4" />
            <p className="text-base font-medium">Memuat data...</p>
          </div>
        ) : filteredData.length === 0 ? (
          <div className="p-20 text-center text-slate-500 bg-white">
            <Store className="w-12 h-12 mx-auto mb-4 text-slate-300" />
            <p className="text-base">Tidak ada data ditemukan</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-white">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold">
                  <th className="px-6 py-4 text-center w-20">Aksi</th>
                  <th className="px-6 py-4 text-center w-16">No</th>
                  <th className="px-6 py-4">Nama Usaha</th>
                  <th className="px-6 py-4">Skala Usaha</th>
                  <th className="px-6 py-4">Provinsi</th>
                  <th className="px-6 py-4">Kab/Kot</th>
                  <th className="px-6 py-4">Kecamatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredData.map((item, index) => (
                  <tr key={item.id_data_badan_usaha} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => setSelectedUmkm(item)}
                        className="p-1.5 rounded bg-slate-100 text-slate-500 hover:text-white hover:bg-[#193b58] transition-colors"
                        title="Lihat Detail"
                      >
                        <Eye className="w-5 h-5 mx-auto" />
                      </button>
                    </td>
                    <td className="px-6 py-4 text-center font-medium">{index + 1}</td>
                    <td className="px-6 py-4 font-medium text-[#193b58] uppercase">{item.nama_usaha}</td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded border ${
                        item.skala_usaha === 'Mikro' ? 'border-orange-200 bg-orange-50 text-orange-600' :
                        item.skala_usaha === 'Kecil' ? 'border-blue-200 bg-blue-50 text-blue-600' :
                        'border-purple-200 bg-purple-50 text-purple-600'
                      }`}>
                        {item.skala_usaha === 'Mikro' && <Diamond className="w-3.5 h-3.5" />}
                        {item.skala_usaha === 'Kecil' && <Briefcase className="w-3.5 h-3.5" />}
                        {item.skala_usaha === 'Menengah' && <Award className="w-3.5 h-3.5" />}
                        <span className="font-bold text-xs">{item.skala_usaha}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">{item.prov_usaha}</td>
                    <td className="px-6 py-4">{item.kab_usaha}</td>
                    <td className="px-6 py-4">{item.kec_usaha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {/* Pagination Mockup */}
        <div className="bg-white p-6 border-t border-slate-200 flex items-center justify-end gap-6 text-sm text-slate-600">
          <div className="flex items-center gap-3">
            <span>Baris per halaman:</span>
            <select className="border border-slate-300 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500">
              <option>10</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>
          <span className="font-medium">1-{Math.min(filteredData.length, 10)} dari {formatNumber(stats.total)}</span>
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded border border-slate-200 hover:bg-slate-100 text-slate-400 disabled:opacity-50" disabled>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="p-1.5 rounded border border-slate-200 hover:bg-slate-100 text-slate-700">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
