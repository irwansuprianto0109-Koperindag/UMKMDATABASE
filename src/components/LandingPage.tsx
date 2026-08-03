import { useState, useEffect, useMemo } from 'react';
import { LogIn, Store, Diamond, Briefcase, Award, ArrowRight, Loader2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import LoginModal from './LoginModal';
import { fetchUmkmData } from '../services/api';
import type { UmkmData } from '../types/umkm';

interface LandingPageProps {
  onLoginSuccess: () => void;
}

const formatNumber = (num: any) => {
  if (!num) return '0';
  return Number(num).toLocaleString('id-ID');
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-slate-200 shadow-lg rounded-lg">
        <p className="font-bold text-slate-700">{label}</p>
        <p className="text-[#00475e]">{formatNumber(payload[0].value)} Unit</p>
      </div>
    );
  }
  return null;
};

export default function LandingPage({ onLoginSuccess }: LandingPageProps) {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [data, setData] = useState<UmkmData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const result = await fetchUmkmData();
        setData(result);
      } catch (err: any) {
        setError(err.message || 'Gagal memuat data statistik');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const stats = useMemo(() => {
    const total = data.length;
    const mikro = data.filter(d => d.skala_usaha === 'Mikro').length;
    const kecil = data.filter(d => d.skala_usaha === 'Kecil').length;
    const menengah = data.filter(d => d.skala_usaha === 'Menengah').length;
    
    // Group by kecamatan
    const wilayahMap = new Map<string, number>();
    data.forEach(d => {
      const kec = d.kec_usaha?.toUpperCase() || 'TIDAK DIKETAHUI';
      wilayahMap.set(kec, (wilayahMap.get(kec) || 0) + 1);
    });

    const wilayahDataArray = Array.from(wilayahMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value); // Sort descending

    return { total, mikro, kecil, menengah, wilayahData: wilayahDataArray };
  }, [data]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#00475e] text-white flex flex-wrap content-center justify-center rounded-lg shadow-sm relative overflow-hidden">
               <div className="w-5 h-5 border-2 border-white rounded-full"></div>
               <div className="absolute w-1 h-5 bg-yellow-400 rotate-45"></div>
            </div>
            <div>
              <h1 className="font-black text-[#00475e] text-xl leading-tight tracking-wide">SISTEM UMKM</h1>
              <h2 className="text-sm text-amber-500 font-bold uppercase tracking-wider">KABUPATEN BERAU</h2>
            </div>
          </div>
          
          <button 
            onClick={() => setIsLoginModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#00475e] hover:bg-[#003647] text-white font-medium rounded-lg transition-all shadow hover:shadow-lg hover:-translate-y-0.5"
          >
            <LogIn className="w-5 h-5" />
            Login Pegawai
          </button>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative bg-[#00475e] overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80" 
              alt="Berau Market" 
              className="w-full h-full object-cover opacity-20 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#00475e] to-transparent"></div>
          </div>
          
          <div className="max-w-[1400px] mx-auto px-6 py-24 relative z-10 text-white">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-amber-400 text-sm font-bold mb-6 border border-white/20">
                <Store className="w-4 h-4" /> Portal Publik
              </div>
              <h2 className="text-5xl font-black mb-6 leading-tight">
                Pusat Informasi Data Tunggal UMKM <span className="text-amber-400">Kabupaten Berau</span>
              </h2>
              <p className="text-lg text-blue-100 mb-10 leading-relaxed max-w-xl">
                Menyajikan transparansi data persebaran dan statistik pertumbuhan Usaha Mikro, Kecil, dan Menengah di wilayah Kabupaten Berau secara real-time.
              </p>
              <button 
                onClick={() => {
                  document.getElementById('statistik')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-2 text-white font-medium hover:text-amber-400 transition-colors"
              >
                Lihat Statistik Publik <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div id="statistik" className="max-w-[1400px] mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-black text-[#00475e] mb-4">Statistik Sebaran UMKM</h3>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Berdasarkan kriteria penjualan tahunan sebagaimana dimaksud dalam Pasal 35 ayat (5) Peraturan Pemerintah Nomor 7 Tahun 2021 tentang Kemudahan, Pelindungan, dan Pemberdayaan Koperasi serta UMKM
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
            
            {/* Total Highlight */}
            <div className="lg:col-span-12 flex justify-center mb-4">
              <div className="bg-white px-10 py-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6">
                <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
                  <Store className="w-10 h-10" />
                </div>
                <div>
                  <h4 className="text-slate-500 font-bold uppercase tracking-wider mb-1">Total UMKM Terdata</h4>
                  <p className="text-5xl font-black text-[#00475e] mb-1">
                    {isLoading ? <Loader2 className="w-8 h-8 animate-spin" /> : formatNumber(stats.total)}
                  </p>
                  <p className="text-sm text-slate-400 font-medium">Data Real-time API</p>
                </div>
              </div>
            </div>

            {/* Skala Usaha Cards */}
            <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Usaha Mikro */}
              <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm relative overflow-hidden flex flex-col group hover:shadow-md transition-all hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                      <Diamond className="w-6 h-6 text-orange-600" />
                    </div>
                    <span className="text-slate-700 font-black text-xl">Usaha Mikro</span>
                  </div>
                  <p className="text-4xl font-black text-[#00475e] mb-2">
                    {isLoading ? '-' : formatNumber(stats.mikro)}
                  </p>
                  <p className="text-sm text-slate-500 font-medium">Unit Usaha</p>
                </div>
              </div>

              {/* Usaha Kecil */}
              <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm relative overflow-hidden flex flex-col group hover:shadow-md transition-all hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-blue-600" />
                    </div>
                    <span className="text-slate-700 font-black text-xl">Usaha Kecil</span>
                  </div>
                  <p className="text-4xl font-black text-[#00475e] mb-2">
                    {isLoading ? '-' : formatNumber(stats.kecil)}
                  </p>
                  <p className="text-sm text-slate-500 font-medium">Unit Usaha</p>
                </div>
              </div>

              {/* Usaha Menengah */}
              <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm relative overflow-hidden flex flex-col group hover:shadow-md transition-all hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-40 h-40 bg-purple-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                      <Award className="w-6 h-6 text-purple-600" />
                    </div>
                    <span className="text-slate-700 font-black text-xl">Usaha Menengah</span>
                  </div>
                  <p className="text-4xl font-black text-[#00475e] mb-2">
                    {isLoading ? '-' : formatNumber(stats.menengah)}
                  </p>
                  <p className="text-sm text-slate-500 font-medium">Unit Usaha</p>
                </div>
              </div>

            </div>

            {/* Chart Wilayah */}
            <div className="lg:col-span-12 mt-8 bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <div className="mb-8">
                <h3 className="text-xl font-bold text-[#00475e]">Sebaran UMKM Berdasarkan Wilayah Kecamatan</h3>
                <p className="text-sm text-slate-500 mt-2">Data jumlah unit usaha yang tersebar di wilayah Kabupaten Berau.</p>
              </div>
              
              {isLoading ? (
                <div className="h-[500px] w-full flex items-center justify-center flex-col gap-4">
                  <Loader2 className="w-10 h-10 text-[#00475e] animate-spin" />
                  <p className="text-slate-500">Memuat data dari API...</p>
                </div>
              ) : error ? (
                <div className="h-[500px] w-full flex items-center justify-center">
                  <div className="bg-red-50 text-red-600 px-6 py-4 rounded-lg">
                    {error}
                  </div>
                </div>
              ) : stats.wilayahData.length === 0 ? (
                <div className="h-[500px] w-full flex items-center justify-center">
                  <div className="text-slate-500">
                    Tidak ada data yang tersedia saat ini.
                  </div>
                </div>
              ) : (
                <div className="h-[500px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.wilayahData} layout="vertical" margin={{ top: 10, right: 50, left: 20, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                      <XAxis type="number" tick={{fontSize: 12, fill: '#64748b'}} />
                      <YAxis dataKey="name" type="category" width={120} tick={{fontSize: 11, fill: '#475569', fontWeight: 500}} />
                      <Tooltip content={<CustomTooltip />} cursor={{fill: '#f8fafc'}} />
                      <Bar 
                        dataKey="value" 
                        fill="#00475e" 
                        radius={[0, 6, 6, 0]} 
                        barSize={20}
                        label={{ position: 'right', fill: '#0f172a', fontSize: 13, fontWeight: 'bold', formatter: formatNumber }}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 text-center border-t border-slate-800">
        <p>© 2026 Diskoperindag Kabupaten Berau. Hak Cipta Dilindungi.</p>
      </footer>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={() => {
          setIsLoginModalOpen(false);
          onLoginSuccess();
        }} 
      />
    </div>
  );
}
