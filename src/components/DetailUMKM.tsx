import type { UmkmData } from '../types/umkm';
import { 
  ArrowLeft, Building2, User, MapPin, 
  Phone, Activity, Calendar,
  Store, Users, Map
} from 'lucide-react';

interface DetailUMKMProps {
  data: UmkmData;
  onBack: () => void;
}

const formatRupiah = (number: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(number);
};

export default function DetailUMKM({ data, onBack }: DetailUMKMProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Profile */}
      <div className="relative h-64 bg-slate-800">
        <img 
          src={data.foto_usaha || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80'} 
          alt="Foto Usaha"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#193b58] to-transparent"></div>
        <div className="absolute top-6 left-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg text-white font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali
          </button>
        </div>
        <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500 text-white text-xs font-bold rounded-full mb-3 shadow-lg">
              {data.skala_usaha.toUpperCase()}
            </div>
            <h2 className="text-4xl font-bold text-white mb-2 shadow-sm">{data.nama_usaha}</h2>
            <p className="text-blue-100 flex items-center gap-2">
              <Store className="w-4 h-4" /> {data.kegiatan_utama} ({data.status_badan_usaha})
            </p>
          </div>
          <div className="text-right">
            <p className="text-white font-mono text-sm opacity-80">NIB</p>
            <p className="text-xl font-bold text-white tracking-widest">{data.nib}</p>
            <p className="text-white/60 text-xs mt-1">ID Data: {data.id_data_badan_usaha}</p>
          </div>
        </div>
      </div>

      <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Informasi Usaha */}
          <section>
            <h3 className="text-lg font-bold text-[#193b58] flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              Informasi Badan Usaha
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-slate-400 mb-1">Produk Utama</p>
                <p className="font-medium text-slate-800">{data.produk_utama}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Beroperasi Sejak</p>
                <p className="font-medium text-slate-800 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  Bulan {data.bulan_mulai_operasi}, Tahun {data.tahun_mulai_operasi}
                </p>
              </div>
              <div className="col-span-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-xs text-slate-400 mb-2">Klasifikasi Baku Lapangan Usaha Indonesia (KBLI)</p>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-slate-700">{data.kode_kbli}</span>
                  <span className="text-sm text-slate-600">{data.kategori_kbli}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Kondisi Keuangan */}
          <section>
            <h3 className="text-lg font-bold text-[#193b58] flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
              <Activity className="w-5 h-5 text-emerald-600" />
              Kondisi Finansial
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
                <p className="text-xs text-emerald-600 font-bold mb-1 uppercase">Modal Pendirian</p>
                <p className="font-bold text-lg text-emerald-900">{formatRupiah(data.modal_pendirian)}</p>
              </div>
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
                <p className="text-xs text-blue-600 font-bold mb-1 uppercase">Omzet Tahunan</p>
                <p className="font-bold text-lg text-blue-900">{formatRupiah(data.omzet_tahunan)}</p>
              </div>
              <div className="bg-purple-50 border border-purple-100 p-4 rounded-xl">
                <p className="text-xs text-purple-600 font-bold mb-1 uppercase">Total Aset</p>
                <p className="font-bold text-lg text-purple-900">{formatRupiah(data.asset)}</p>
              </div>
            </div>
          </section>
          
          {/* Lokasi Usaha */}
          <section>
            <h3 className="text-lg font-bold text-[#193b58] flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
              <MapPin className="w-5 h-5 text-red-500" />
              Lokasi Usaha
            </h3>
            <div className="flex gap-4 items-start">
              <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="font-medium text-slate-800 mb-1">{data.alamat_usaha}</p>
                <p className="text-sm text-slate-500 mb-2">RT {data.rt_usaha} / RW {data.rw_usaha}</p>
                <p className="text-sm font-medium text-[#193b58]">
                  Kec. {data.kec_usaha}, Kel. {data.kel_usaha}
                </p>
                <p className="text-sm text-slate-500 uppercase">{data.kab_usaha}, {data.prov_usaha}</p>
              </div>
              <div className="w-48 h-32 bg-slate-200 rounded-xl overflow-hidden relative flex items-center justify-center border border-slate-300">
                 {/* Map Placeholder */}
                 <div className="absolute inset-0 opacity-30" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.4\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")'}}></div>
                 <div className="text-center z-10">
                   <Map className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                   <p className="text-[10px] text-slate-500 font-mono">{data.alamat_latitude}, {data.alamat_longitude}</p>
                 </div>
              </div>
            </div>
          </section>

          {/* Tenaga Kerja */}
          <section>
            <h3 className="text-lg font-bold text-[#193b58] flex items-center gap-2 mb-4 border-b border-slate-100 pb-2">
              <Users className="w-5 h-5 text-orange-500" />
              Tenaga Kerja
            </h3>
            
            <div className="bg-slate-50 rounded-xl border border-slate-100 overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 text-slate-600 text-xs uppercase">
                  <tr>
                    <th className="px-4 py-3">Kategori Pekerja</th>
                    <th className="px-4 py-3 text-center">Laki-Laki</th>
                    <th className="px-4 py-3 text-center">Perempuan</th>
                    <th className="px-4 py-3 text-center bg-orange-50 text-orange-700">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-4 py-3 font-medium">Dibayar (Non-Disabilitas)</td>
                    <td className="px-4 py-3 text-center">{data.tk_dibayar_laki}</td>
                    <td className="px-4 py-3 text-center">{data.tk_dibayar_perempuan}</td>
                    <td className="px-4 py-3 text-center font-bold bg-orange-50/30">{data.tk_dibayar_laki + data.tk_dibayar_perempuan}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Dibayar (Disabilitas)</td>
                    <td className="px-4 py-3 text-center">{data.tk_dibayar_disabil_laki}</td>
                    <td className="px-4 py-3 text-center">{data.tk_dibayar_disabil_perempuan}</td>
                    <td className="px-4 py-3 text-center font-bold bg-orange-50/30">{data.tk_dibayar_disabil_laki + data.tk_dibayar_disabil_perempuan}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Tidak Dibayar (Non-Disabilitas)</td>
                    <td className="px-4 py-3 text-center">{data.tk_not_dibayar_laki}</td>
                    <td className="px-4 py-3 text-center">{data.tk_not_dibayar_perempuan}</td>
                    <td className="px-4 py-3 text-center font-bold bg-orange-50/30">{data.tk_not_dibayar_laki + data.tk_not_dibayar_perempuan}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Tidak Dibayar (Disabilitas)</td>
                    <td className="px-4 py-3 text-center">{data.tk_not_dibayar_disabil_laki}</td>
                    <td className="px-4 py-3 text-center">{data.tk_not_dibayar_disabil_perempua}</td>
                    <td className="px-4 py-3 text-center font-bold bg-orange-50/30">{data.tk_not_dibayar_disabil_laki + data.tk_not_dibayar_disabil_perempua}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

        </div>

        {/* Right Column (Owner Info) */}
        <div>
          <div className="bg-[#193b58] rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
             {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6 border-b border-white/10 pb-4 relative z-10">
              <User className="w-5 h-5 text-amber-400" />
              Profil Pengusaha
            </h3>

            <div className="space-y-5 relative z-10">
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Nama Lengkap</p>
                <p className="font-bold text-lg">{data.nama_pengusaha}</p>
              </div>
              
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1">NIK (Nomor Induk Kependudukan)</p>
                <p className="font-mono bg-black/20 py-1.5 px-3 rounded text-sm inline-block">{data.nik_pengusaha}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Jenis Kelamin</p>
                  <p className="text-sm font-medium">{data.jenis_kelamin}</p>
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Tgl Lahir</p>
                  <p className="text-sm font-medium">{data.tanggal_lahir}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Pendidikan</p>
                  <p className="text-sm font-medium">{data.pendidikan_formal}</p>
                </div>
                <div>
                  <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Disabilitas?</p>
                  <p className="text-sm font-medium">
                    {data.is_disabilitas ? (
                      <span className="text-red-300 font-bold">Ya</span>
                    ) : (
                      <span className="text-emerald-300">Tidak</span>
                    )}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs text-white/50 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Phone className="w-3 h-3" /> Kontak HP
                </p>
                <p className="text-sm font-medium">{data.kontak_hp}</p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs text-white/50 uppercase tracking-wider mb-2">Alamat Pengusaha</p>
                <p className="text-sm leading-relaxed text-white/90">
                  {data.alamat_pengusaha}, RT {data.rt_pengusaha} / RW {data.rw_pengusaha}<br/>
                  Kec. {data.kec_pengusaha}, Kel. {data.kel_pengusaha}<br/>
                  <span className="uppercase text-white/70 text-xs mt-1 block">{data.kab_pengusaha}, {data.prov_pengusaha}</span>
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
