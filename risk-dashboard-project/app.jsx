import React, { useState, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Shield, AlertTriangle, Target, Lock, FileText, Download, LogOut,
  Plus, Search, Filter, X, ChevronRight, ChevronDown, BarChart3,
  Package, Users, Server, Zap, Wifi, ShoppingCart, Eye, Edit2,
  Trash2, CheckCircle2, AlertCircle, TrendingUp, BookOpen, Grid3x3,
  Building2, User, KeyRound
} from 'lucide-react';

// ============ INITIAL DATA (from interview transcript) ============
const initialAssets = [
  { id: 1, name: 'Stok Barang Sembako', category: 'Inventory', criticality: 'High', description: 'Beras, minyak, gula, Indomie - bahan pokok yang paling sering dicari konsumen' },
  { id: 2, name: 'Sistem POS (Point of Sale)', category: 'Sistem', criticality: 'High', description: 'Sistem kasir terhubung dengan inventory, outsource' },
  { id: 3, name: 'Server (Outsource)', category: 'Infrastruktur', criticality: 'High', description: 'Server outsource untuk POS dan sistem inventory' },
  { id: 4, name: 'Jaringan Internet', category: 'Infrastruktur', criticality: 'High', description: 'Koneksi internet wajib untuk operasional sistem' },
  { id: 5, name: 'Karyawan', category: 'SDM', criticality: 'Medium', description: 'Kasir & staff dengan 2 shift (9-15 & 15-22)' },
  { id: 6, name: 'Supplier', category: 'Supply Chain', criticality: 'High', description: 'Pemasok bahan pokok & produk swalayan' },
  { id: 7, name: 'Sumber Listrik', category: 'Infrastruktur', criticality: 'High', description: 'Listrik PLN untuk operasional toko' },
  { id: 8, name: 'Data Transaksi', category: 'Data', criticality: 'High', description: 'Backup harian softcopy & nota belanja, disimpan di harddisk per tahun' },
];

const initialVulnerabilities = [
  { id: 1, assetId: 2, name: 'Sinkronisasi stok tidak akurat', category: 'Sistem', description: 'Stok di sistem tidak sesuai dengan kondisi lapangan akibat migrasi server lokal ke outsource' },
  { id: 2, assetId: 4, name: 'Ketergantungan penuh pada internet', category: 'Infrastruktur', description: 'Sistem kasir lag jika internet lambat' },
  { id: 3, assetId: 7, name: 'Ketergantungan listrik PLN', category: 'Infrastruktur', description: 'Operasional terganggu saat mati lampu, transaksi bisa ter-reset' },
  { id: 4, assetId: 5, name: 'Kurangnya product knowledge karyawan', category: 'SDM', description: 'Kesalahan scan harga akibat barang dan harga tidak sinkron' },
  { id: 5, assetId: 3, name: 'Single point of failure pada server outsource', category: 'Sistem', description: 'Jika server outsource down, transaksi terpaksa manual' },
  { id: 6, assetId: 1, name: 'Stok habis (stockout)', category: 'Inventory', description: 'Barang pokok yang dicari konsumen tidak tersedia' },
  { id: 7, assetId: 8, name: 'Backup hanya tahunan ke harddisk', category: 'Data', description: 'Risiko kehilangan data jika harddisk rusak' },
];

const initialThreats = [
  { id: 1, vulnerabilityId: 1, name: 'Selisih stok berkelanjutan', category: 'Operasional', likelihood: 3, impact: 2, description: 'Stok terus tidak sesuai, mempengaruhi keputusan pembelian' },
  { id: 2, vulnerabilityId: 2, name: 'Lag sistem kasir', category: 'Operasional', likelihood: 3, impact: 2, description: 'Antrean panjang akibat sistem lambat' },
  { id: 3, vulnerabilityId: 3, name: 'Mati lampu / pemadaman', category: 'Eksternal', likelihood: 3, impact: 3, description: 'Transaksi terhenti, ke-reset, antrean menumpuk' },
  { id: 4, vulnerabilityId: 4, name: 'Salah harga produk (human error)', category: 'SDM', likelihood: 3, impact: 2, description: 'Konsumen komplain, kerugian finansial' },
  { id: 5, vulnerabilityId: 5, name: 'Server outsource down', category: 'Sistem', likelihood: 2, impact: 3, description: 'Maksimal 2 jam, transaksi manual diperlukan' },
  { id: 6, vulnerabilityId: 6, name: 'Kehilangan penjualan akibat stockout', category: 'Operasional', likelihood: 2, impact: 3, description: 'Konsumen pindah ke pesaing' },
  { id: 7, vulnerabilityId: 7, name: 'Kerusakan harddisk backup', category: 'Data', likelihood: 1, impact: 3, description: 'Kehilangan riwayat data tahunan' },
  { id: 8, vulnerabilityId: 2, name: 'Serangan virus / malware', category: 'Keamanan', likelihood: 1, impact: 3, description: 'Sejauh ini belum pernah, tetapi potensi tetap ada' },
  { id: 9, vulnerabilityId: 5, name: 'Kebocoran data kredensial', category: 'Keamanan', likelihood: 1, impact: 3, description: 'Risiko jika username/password tier owner/manager bocor' },
];

const initialControls = [
  { id: 1, threatId: 3, name: 'Generator / Genset', type: 'Preventif', status: 'Aktif', description: 'Mengatasi mati lampu dengan cepat (beberapa menit)' },
  { id: 2, threatId: 8, name: 'Antivirus', type: 'Preventif', status: 'Aktif', description: 'Instalasi antivirus pada sistem' },
  { id: 3, threatId: 7, name: 'Backup data harian', type: 'Korektif', status: 'Aktif', description: 'Backup softcopy + nota fisik, harddisk tahunan' },
  { id: 4, threatId: 9, name: 'Sistem login 3-tier (Owner/Manager/Karyawan)', type: 'Preventif', status: 'Aktif', description: 'Username & password masing-masing user terpisah' },
  { id: 5, threatId: 5, name: 'SOP gangguan sistem', type: 'Detektif', status: 'Aktif', description: 'Prosedur tertulis penanganan kejadian gangguan' },
  { id: 6, threatId: 4, name: 'Training product knowledge', type: 'Preventif', status: 'Aktif', description: 'Pelatihan karyawan mengenali produk & harga' },
  { id: 7, threatId: 2, name: 'Monitoring transaksi real-time via HP', type: 'Detektif', status: 'Aktif', description: 'Akses dari atasan untuk pantau dari luar kantor' },
  { id: 8, threatId: 5, name: 'Tim IT in-house untuk minor issue', type: 'Korektif', status: 'Aktif', description: 'Penanganan masalah kecil tanpa harus menunggu vendor' },
];

const CATEGORY_ICONS = {
  'Inventory': Package, 'Sistem': Server, 'Infrastruktur': Wifi, 'SDM': Users,
  'Supply Chain': ShoppingCart, 'Data': FileText, 'Operasional': TrendingUp,
  'Eksternal': Zap, 'Keamanan': Shield,
};

// ============ HELPERS ============
const getRiskScore = (l, i) => l * i;
const getRiskLevel = (score) => {
  if (score <= 2) return { level: 'Rendah', color: 'emerald', bg: '#10b98115', text: '#059669', solid: '#10b981' };
  if (score <= 4) return { level: 'Sedang', color: 'amber', bg: '#f59e0b15', text: '#b45309', solid: '#f59e0b' };
  return { level: 'Tinggi', color: 'rose', bg: '#e11d4815', text: '#be123c', solid: '#e11d48' };
};
const LIKELIHOOD_LABELS = ['', 'Rendah', 'Sedang', 'Tinggi'];
const IMPACT_LABELS = ['', 'Kecil', 'Sedang', 'Besar'];

// ============ LOGIN ============
function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('admin');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (role === 'admin' && username === 'admin' && password === 'admin123') {
      onLogin({ username, role: 'admin', name: 'Administrator' });
    } else if (role === 'user' && username === 'user' && password === 'user123') {
      onLogin({ username, role: 'user', name: 'Pengguna' });
    } else {
      setError('Kredensial salah. Coba: admin/admin123 atau user/user123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #0f1729 0%, #1e293b 50%, #0f1729 100%)'}}>
      <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 20% 30%, #d97706 0%, transparent 40%), radial-gradient(circle at 80% 70%, #be123c 0%, transparent 40%)'}}/>
      <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px'}}/>

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 20px 40px -10px rgba(245, 158, 11, 0.4)'}}>
            <Shield className="w-8 h-8 text-white" strokeWidth={2.5}/>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight" style={{fontFamily: 'Fraunces, Georgia, serif'}}>Risk Management</h1>
          <p className="text-slate-400 mt-2 text-sm tracking-wide uppercase">PT Top Mandiri Perkasa</p>
          <p className="text-amber-500/80 text-xs mt-1">Top Swalayan Kolaka · Est. 2006</p>
        </div>

        <div className="rounded-2xl p-7 backdrop-blur-xl" style={{background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)'}}>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl mb-6" style={{background: 'rgba(0,0,0,0.3)'}}>
            <button onClick={() => setRole('admin')} className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${role==='admin' ? 'text-slate-900' : 'text-slate-400 hover:text-white'}`} style={role==='admin'?{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}:{}}>
              <KeyRound className="w-4 h-4 inline mr-1.5"/>Admin
            </button>
            <button onClick={() => setRole('user')} className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${role==='user' ? 'text-slate-900' : 'text-slate-400 hover:text-white'}`} style={role==='user'?{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}:{}}>
              <User className="w-4 h-4 inline mr-1.5"/>User
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-slate-400 mb-1.5 block">Username</label>
              <input value={username} onChange={e=>setUsername(e.target.value)} className="w-full px-4 py-3 rounded-lg text-white outline-none transition-all focus:ring-2" style={{background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.08)'}} placeholder={role==='admin'?'admin':'user'}/>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-slate-400 mb-1.5 block">Password</label>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleSubmit()} className="w-full px-4 py-3 rounded-lg text-white outline-none" style={{background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.08)'}} placeholder="••••••••"/>
            </div>
            {error && <div className="text-rose-400 text-xs px-3 py-2 rounded-lg" style={{background:'rgba(225,29,72,0.1)'}}>{error}</div>}
            <button onClick={handleSubmit} className="w-full py-3 rounded-lg font-semibold text-slate-900 transition-all hover:scale-[1.02]" style={{background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', boxShadow: '0 10px 30px -5px rgba(245, 158, 11, 0.5)'}}>
              Masuk Dashboard
            </button>
          </div>

          <div className="mt-5 pt-5 text-xs text-slate-500 text-center" style={{borderTop: '1px solid rgba(255,255,255,0.05)'}}>
            <p>Demo: <span className="text-amber-500">admin/admin123</span> · <span className="text-amber-500">user/user123</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ SIDEBAR ============
function Sidebar({ activeTab, setActiveTab, user, onLogout }) {
  const menus = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'assets', label: 'Aset', icon: Package },
    { id: 'vulnerabilities', label: 'Kerentanan', icon: AlertCircle },
    { id: 'threats', label: 'Ancaman', icon: AlertTriangle },
    { id: 'register', label: 'Risk Register', icon: FileText },
    { id: 'matrix', label: 'Risk Matrix', icon: Grid3x3 },
    { id: 'controls', label: 'Kontrol', icon: Lock },
    { id: 'docs', label: 'Dokumentasi', icon: BookOpen },
  ];

  return (
    <aside className="w-64 flex flex-col" style={{background: '#0f172a', borderRight: '1px solid rgba(255,255,255,0.05)'}}>
      <div className="p-5" style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background: 'linear-gradient(135deg, #f59e0b, #d97706)'}}>
            <Shield className="w-5 h-5 text-white" strokeWidth={2.5}/>
          </div>
          <div>
            <div className="text-white font-bold text-sm" style={{fontFamily: 'Fraunces, Georgia, serif'}}>Risk Mgmt</div>
            <div className="text-amber-500/70 text-[10px] uppercase tracking-wider">Top Swalayan</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {menus.map(m => {
          const Icon = m.icon;
          const active = activeTab === m.id;
          return (
            <button key={m.id} onClick={() => setActiveTab(m.id)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all" style={active ? {background: 'linear-gradient(90deg, rgba(245,158,11,0.15), transparent)', color: '#fbbf24', borderLeft: '2px solid #f59e0b'} : {color: '#94a3b8'}}>
              <Icon className="w-4 h-4"/>
              <span>{m.label}</span>
              {active && <ChevronRight className="w-4 h-4 ml-auto"/>}
            </button>
          );
        })}
      </nav>

      <div className="p-4" style={{borderTop: '1px solid rgba(255,255,255,0.05)'}}>
        <div className="flex items-center gap-3 mb-3 px-2">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-slate-900 font-bold text-sm" style={{background: 'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-medium truncate">{user.name}</div>
            <div className="text-slate-500 text-xs uppercase tracking-wider">{user.role}</div>
          </div>
        </div>
        <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-slate-400 hover:text-white text-xs transition-all" style={{background: 'rgba(255,255,255,0.03)'}}>
          <LogOut className="w-3.5 h-3.5"/>Keluar
        </button>
      </div>
    </aside>
  );
}

// ============ OVERVIEW ============
function Overview({ assets, vulns, threats, controls, setActiveTab }) {
  const stats = useMemo(() => {
    const risks = threats.map(t => ({...t, score: getRiskScore(t.likelihood, t.impact)}));
    const high = risks.filter(r => r.score > 4).length;
    const med = risks.filter(r => r.score > 2 && r.score <= 4).length;
    const low = risks.filter(r => r.score <= 2).length;
    const avg = risks.reduce((s,r)=>s+r.score,0)/risks.length || 0;
    return { high, med, low, avg: avg.toFixed(2), total: risks.length };
  }, [threats]);

  const topRisks = useMemo(() => [...threats].map(t => ({...t, score: getRiskScore(t.likelihood, t.impact)})).sort((a,b)=>b.score-a.score).slice(0,5), [threats]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl text-white font-bold tracking-tight" style={{fontFamily: 'Fraunces, Georgia, serif'}}>Ringkasan Risiko</h2>
        <p className="text-slate-400 text-sm mt-1">Pemantauan menyeluruh atas profil risiko PT Top Mandiri Perkasa</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          {label: 'Total Aset', value: assets.length, icon: Package, color: '#3b82f6', section:'assets'},
          {label: 'Kerentanan', value: vulns.length, icon: AlertCircle, color: '#f59e0b', section:'vulnerabilities'},
          {label: 'Ancaman', value: threats.length, icon: AlertTriangle, color: '#e11d48', section:'threats'},
          {label: 'Kontrol Aktif', value: controls.length, icon: Lock, color: '#10b981', section:'controls'},
        ].map(s => {
          const Icon = s.icon;
          return (
            <button key={s.label} onClick={()=>setActiveTab(s.section)} className="p-5 rounded-2xl text-left transition-all hover:scale-[1.02]" style={{background: '#1e293b', border: '1px solid rgba(255,255,255,0.05)'}}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background: `${s.color}20`}}>
                  <Icon className="w-5 h-5" style={{color: s.color}}/>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600"/>
              </div>
              <div className="text-3xl font-bold text-white" style={{fontFamily: 'Fraunces, Georgia, serif'}}>{s.value}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">{s.label}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 p-6 rounded-2xl" style={{background: '#1e293b', border: '1px solid rgba(255,255,255,0.05)'}}>
          <h3 className="text-white font-bold text-lg mb-4">Distribusi Tingkat Risiko</h3>
          <div className="space-y-3">
            {[
              {label: 'Risiko Tinggi', value: stats.high, color: '#e11d48', total: stats.total},
              {label: 'Risiko Sedang', value: stats.med, color: '#f59e0b', total: stats.total},
              {label: 'Risiko Rendah', value: stats.low, color: '#10b981', total: stats.total},
            ].map(r => (
              <div key={r.label}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-slate-300 text-sm">{r.label}</span>
                  <span className="text-white text-sm font-semibold">{r.value} <span className="text-slate-500 font-normal">/ {r.total}</span></span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{background: 'rgba(0,0,0,0.3)'}}>
                  <div className="h-full transition-all" style={{width: `${(r.value/r.total)*100}%`, background: r.color}}/>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-5 flex items-center justify-between" style={{borderTop: '1px solid rgba(255,255,255,0.05)'}}>
            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Skor Rata-Rata</div>
              <div className="text-2xl font-bold text-white mt-0.5" style={{fontFamily: 'Fraunces, Georgia, serif'}}>{stats.avg}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500 uppercase tracking-wider">Status Profile</div>
              <div className="text-amber-500 font-semibold mt-0.5">{stats.high > 0 ? 'Perlu Perhatian' : 'Terkendali'}</div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl" style={{background: '#1e293b', border: '1px solid rgba(255,255,255,0.05)'}}>
          <h3 className="text-white font-bold text-lg mb-4">Top 5 Risiko</h3>
          <div className="space-y-2.5">
            {topRisks.map((r, idx) => {
              const lvl = getRiskLevel(r.score);
              return (
                <div key={r.id} className="flex items-center gap-3 p-2 rounded-lg" style={{background: 'rgba(0,0,0,0.2)'}}>
                  <div className="text-slate-600 font-bold text-xs w-5">#{idx+1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-xs font-medium truncate">{r.name}</div>
                    <div className="text-slate-500 text-[10px] uppercase tracking-wider">{r.category}</div>
                  </div>
                  <div className="text-xs font-bold px-2 py-0.5 rounded" style={{background: lvl.bg, color: lvl.text}}>{r.score}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============ ASSET MANAGER ============
function AssetManager({ assets, setAssets, user }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('Semua');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', category: 'Inventory', criticality: 'Medium', description: '' });

  const categories = ['Semua', ...new Set(assets.map(a=>a.category))];
  const filtered = assets.filter(a => (filter==='Semua' || a.category===filter) && a.name.toLowerCase().includes(search.toLowerCase()));

  const handleSave = () => {
    if (!form.name) return;
    if (editing) {
      setAssets(assets.map(a => a.id===editing.id ? {...editing, ...form} : a));
    } else {
      setAssets([...assets, { id: Date.now(), ...form }]);
    }
    setForm({ name: '', category: 'Inventory', criticality: 'Medium', description: '' });
    setShowForm(false); setEditing(null);
  };

  const isAdmin = user.role === 'admin';

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl text-white font-bold tracking-tight" style={{fontFamily: 'Fraunces, Georgia, serif'}}>Manajemen Aset</h2>
          <p className="text-slate-400 text-sm mt-1">{assets.length} aset terdaftar dalam sistem</p>
        </div>
        {isAdmin && (
          <button onClick={()=>{setShowForm(true); setEditing(null); setForm({name:'',category:'Inventory',criticality:'Medium',description:''})}} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-slate-900 font-semibold text-sm" style={{background: 'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>
            <Plus className="w-4 h-4"/>Tambah Aset
          </button>
        )}
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Cari aset..." className="w-full pl-10 pr-4 py-2.5 rounded-lg text-white text-sm outline-none" style={{background: '#1e293b', border: '1px solid rgba(255,255,255,0.05)'}}/>
        </div>
        <select value={filter} onChange={e=>setFilter(e.target.value)} className="px-4 py-2.5 rounded-lg text-white text-sm outline-none" style={{background: '#1e293b', border: '1px solid rgba(255,255,255,0.05)'}}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {showForm && (
        <div className="p-5 rounded-2xl" style={{background: '#1e293b', border: '1px solid #f59e0b40'}}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-white font-bold">{editing ? 'Edit Aset' : 'Aset Baru'}</h3>
            <button onClick={()=>{setShowForm(false); setEditing(null)}} className="text-slate-400 hover:text-white"><X className="w-4 h-4"/></button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama aset" className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}/>
            <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              {['Inventory','Sistem','Infrastruktur','SDM','Supply Chain','Data'].map(c=><option key={c}>{c}</option>)}
            </select>
            <select value={form.criticality} onChange={e=>setForm({...form,criticality:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Deskripsi" rows={2} className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}/>
          </div>
          <button onClick={handleSave} className="mt-3 px-4 py-2 rounded-lg text-slate-900 text-sm font-semibold" style={{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>Simpan</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {filtered.map(a => {
          const Icon = CATEGORY_ICONS[a.category] || Package;
          const critColor = a.criticality==='High'?'#e11d48':a.criticality==='Medium'?'#f59e0b':'#10b981';
          return (
            <div key={a.id} className="p-5 rounded-2xl" style={{background: '#1e293b', border: '1px solid rgba(255,255,255,0.05)'}}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background: `${critColor}20`}}>
                    <Icon className="w-5 h-5" style={{color: critColor}}/>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{a.name}</div>
                    <div className="text-slate-500 text-xs">{a.category}</div>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded font-bold" style={{background: `${critColor}20`, color: critColor}}>{a.criticality}</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed mb-3">{a.description}</p>
              {isAdmin && (
                <div className="flex gap-2 pt-3" style={{borderTop:'1px solid rgba(255,255,255,0.05)'}}>
                  <button onClick={()=>{setEditing(a); setForm({name:a.name,category:a.category,criticality:a.criticality,description:a.description}); setShowForm(true)}} className="flex items-center gap-1 text-xs text-slate-400 hover:text-amber-500"><Edit2 className="w-3 h-3"/>Edit</button>
                  <button onClick={()=>setAssets(assets.filter(x=>x.id!==a.id))} className="flex items-center gap-1 text-xs text-slate-400 hover:text-rose-500"><Trash2 className="w-3 h-3"/>Hapus</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============ VULNERABILITY MANAGER ============
function VulnManager({ vulns, setVulns, assets, user }) {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('Semua');
  const [form, setForm] = useState({ name: '', assetId: assets[0]?.id || 1, category: 'Sistem', description: '' });
  const isAdmin = user.role === 'admin';
  const categories = ['Semua', ...new Set(vulns.map(v=>v.category))];
  const filtered = vulns.filter(v => filter==='Semua' || v.category===filter);

  const handleSave = () => {
    if (!form.name) return;
    setVulns([...vulns, { id: Date.now(), ...form, assetId: parseInt(form.assetId) }]);
    setForm({ name:'', assetId: assets[0]?.id || 1, category:'Sistem', description:'' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl text-white font-bold tracking-tight" style={{fontFamily:'Fraunces, Georgia, serif'}}>Kerentanan</h2>
          <p className="text-slate-400 text-sm mt-1">{vulns.length} kerentanan teridentifikasi</p>
        </div>
        {isAdmin && (
          <button onClick={()=>setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-slate-900 font-semibold text-sm" style={{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>
            <Plus className="w-4 h-4"/>Tambah Kerentanan
          </button>
        )}
      </div>

      <div className="flex gap-2 flex-wrap">
        {categories.map(c => (
          <button key={c} onClick={()=>setFilter(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filter===c?'text-slate-900':'text-slate-400'}`} style={filter===c?{background:'#fbbf24'}:{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>{c}</button>
        ))}
      </div>

      {showForm && (
        <div className="p-5 rounded-2xl" style={{background:'#1e293b', border:'1px solid #f59e0b40'}}>
          <div className="grid grid-cols-2 gap-3">
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama kerentanan" className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}/>
            <select value={form.assetId} onChange={e=>setForm({...form,assetId:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              {assets.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
            <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              {['Sistem','Infrastruktur','SDM','Inventory','Data','Keamanan'].map(c=><option key={c}>{c}</option>)}
            </select>
            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Deskripsi" rows={2} className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}/>
          </div>
          <button onClick={handleSave} className="mt-3 px-4 py-2 rounded-lg text-slate-900 text-sm font-semibold" style={{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>Simpan</button>
        </div>
      )}

      <div className="space-y-3">
        {filtered.map(v => {
          const asset = assets.find(a=>a.id===v.assetId);
          return (
            <div key={v.id} className="p-4 rounded-xl flex items-start gap-4" style={{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:'#f59e0b15'}}>
                <AlertCircle className="w-5 h-5 text-amber-500"/>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-white font-semibold text-sm">{v.name}</h4>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-bold" style={{background:'#f59e0b15', color:'#f59e0b'}}>{v.category}</span>
                </div>
                <p className="text-slate-400 text-xs mb-2">{v.description}</p>
                {asset && <div className="text-[11px] text-slate-500 flex items-center gap-1"><Package className="w-3 h-3"/>Aset: <span className="text-slate-300">{asset.name}</span></div>}
              </div>
              {isAdmin && <button onClick={()=>setVulns(vulns.filter(x=>x.id!==v.id))} className="text-slate-500 hover:text-rose-500"><Trash2 className="w-4 h-4"/></button>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============ THREAT MANAGER ============
function ThreatManager({ threats, setThreats, vulns, assets, user }) {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('Semua');
  const [form, setForm] = useState({ name:'', vulnerabilityId: vulns[0]?.id || 1, category:'Operasional', likelihood:2, impact:2, description:'' });
  const isAdmin = user.role === 'admin';
  const categories = ['Semua', ...new Set(threats.map(t=>t.category))];
  const filtered = threats.filter(t => filter==='Semua' || t.category===filter);

  const handleSave = () => {
    if (!form.name) return;
    setThreats([...threats, { id: Date.now(), ...form, vulnerabilityId: parseInt(form.vulnerabilityId), likelihood: parseInt(form.likelihood), impact: parseInt(form.impact) }]);
    setForm({name:'', vulnerabilityId:vulns[0]?.id||1, category:'Operasional', likelihood:2, impact:2, description:''});
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl text-white font-bold tracking-tight" style={{fontFamily:'Fraunces, Georgia, serif'}}>Ancaman</h2>
          <p className="text-slate-400 text-sm mt-1">{threats.length} ancaman dengan skor risiko terhitung</p>
        </div>
        {isAdmin && (
          <button onClick={()=>setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-slate-900 font-semibold text-sm" style={{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>
            <Plus className="w-4 h-4"/>Tambah Ancaman
          </button>
        )}
      </div>

      <div className="flex gap-2 flex-wrap">
        {categories.map(c => (
          <button key={c} onClick={()=>setFilter(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filter===c?'text-slate-900':'text-slate-400'}`} style={filter===c?{background:'#fbbf24'}:{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>{c}</button>
        ))}
      </div>

      {showForm && (
        <div className="p-5 rounded-2xl" style={{background:'#1e293b', border:'1px solid #f59e0b40'}}>
          <div className="grid grid-cols-2 gap-3">
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama ancaman" className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}/>
            <select value={form.vulnerabilityId} onChange={e=>setForm({...form,vulnerabilityId:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              {vulns.map(v=><option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
            <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              {['Operasional','Eksternal','Sistem','SDM','Data','Keamanan'].map(c=><option key={c}>{c}</option>)}
            </select>
            <div></div>
            <select value={form.likelihood} onChange={e=>setForm({...form,likelihood:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              <option value={1}>Likelihood: Rendah (1)</option>
              <option value={2}>Likelihood: Sedang (2)</option>
              <option value={3}>Likelihood: Tinggi (3)</option>
            </select>
            <select value={form.impact} onChange={e=>setForm({...form,impact:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              <option value={1}>Impact: Kecil (1)</option>
              <option value={2}>Impact: Sedang (2)</option>
              <option value={3}>Impact: Besar (3)</option>
            </select>
            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Deskripsi" rows={2} className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}/>
          </div>
          <button onClick={handleSave} className="mt-3 px-4 py-2 rounded-lg text-slate-900 text-sm font-semibold" style={{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>Simpan</button>
        </div>
      )}

      <div className="space-y-3">
        {filtered.map(t => {
          const score = getRiskScore(t.likelihood, t.impact);
          const lvl = getRiskLevel(score);
          return (
            <div key={t.id} className="p-4 rounded-xl flex items-start gap-4" style={{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{background: lvl.bg}}>
                <AlertTriangle className="w-5 h-5" style={{color: lvl.solid}}/>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="text-white font-semibold text-sm">{t.name}</h4>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-bold" style={{background:'rgba(255,255,255,0.05)', color:'#94a3b8'}}>{t.category}</span>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-bold" style={{background: lvl.bg, color: lvl.text}}>{lvl.level} · {score}</span>
                </div>
                <p className="text-slate-400 text-xs mb-2">{t.description}</p>
                <div className="flex gap-4 text-[11px] text-slate-500">
                  <div>L: <span className="text-slate-300">{LIKELIHOOD_LABELS[t.likelihood]} ({t.likelihood})</span></div>
                  <div>I: <span className="text-slate-300">{IMPACT_LABELS[t.impact]} ({t.impact})</span></div>
                </div>
              </div>
              {isAdmin && <button onClick={()=>setThreats(threats.filter(x=>x.id!==t.id))} className="text-slate-500 hover:text-rose-500"><Trash2 className="w-4 h-4"/></button>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============ RISK MATRIX ============
function RiskMatrix({ threats }) {
  const matrix = [[],[],[],[]];
  threats.forEach(t => {
    if (!matrix[t.likelihood]) matrix[t.likelihood] = [];
    if (!matrix[t.likelihood][t.impact]) matrix[t.likelihood][t.impact] = [];
    matrix[t.likelihood][t.impact].push(t);
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl text-white font-bold tracking-tight" style={{fontFamily:'Fraunces, Georgia, serif'}}>Risk Matrix 3×3</h2>
        <p className="text-slate-400 text-sm mt-1">Visualisasi distribusi risiko berdasarkan likelihood dan impact</p>
      </div>

      <div className="p-8 rounded-2xl" style={{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>
        <div className="flex items-stretch">
          <div className="flex flex-col justify-around pr-6" style={{height: '500px'}}>
            <div className="text-xs uppercase tracking-wider text-slate-400 -rotate-90 origin-center whitespace-nowrap">Likelihood</div>
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-3 gap-3" style={{height: '500px'}}>
              {[3,2,1].map(l => (
                [1,2,3].map(i => {
                  const score = l*i;
                  const lvl = getRiskLevel(score);
                  const items = (matrix[l] && matrix[l][i]) || [];
                  return (
                    <div key={`${l}-${i}`} className="rounded-xl p-3 flex flex-col" style={{background: lvl.bg, border: `1px solid ${lvl.solid}40`}}>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider" style={{color: lvl.text}}>{lvl.level}</span>
                        <span className="text-xs font-bold" style={{color: lvl.text}}>{score}</span>
                      </div>
                      <div className="flex-1 overflow-y-auto space-y-1">
                        {items.map(it => (
                          <div key={it.id} className="text-[10px] p-1.5 rounded leading-tight text-white" style={{background:'rgba(0,0,0,0.3)'}} title={it.name}>{it.name}</div>
                        ))}
                        {items.length===0 && <div className="text-[10px]" style={{color: lvl.text, opacity:0.5}}>Kosong</div>}
                      </div>
                      <div className="text-right mt-2">
                        <span className="text-xl font-bold" style={{color: lvl.text, fontFamily:'Fraunces, Georgia, serif'}}>{items.length}</span>
                      </div>
                    </div>
                  );
                })
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 mt-3 pl-0">
              {['Kecil','Sedang','Besar'].map(l => (
                <div key={l} className="text-center text-xs uppercase tracking-wider text-slate-400">{l}</div>
              ))}
            </div>
            <div className="text-center text-xs uppercase tracking-wider text-slate-400 mt-2">Impact →</div>
          </div>
        </div>

        <div className="mt-8 pt-6 grid grid-cols-3 gap-4" style={{borderTop:'1px solid rgba(255,255,255,0.05)'}}>
          {[
            {label:'Rendah', range:'1-2', color:'#10b981'},
            {label:'Sedang', range:'3-4', color:'#f59e0b'},
            {label:'Tinggi', range:'6-9', color:'#e11d48'},
          ].map(r => (
            <div key={r.label} className="flex items-center gap-3 p-3 rounded-lg" style={{background:'rgba(0,0,0,0.2)'}}>
              <div className="w-3 h-3 rounded-full" style={{background: r.color}}/>
              <div>
                <div className="text-white text-sm font-semibold">{r.label}</div>
                <div className="text-slate-500 text-xs">Skor {r.range}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ RISK REGISTER (with drill-down + export) ============
function RiskRegister({ threats, vulns, assets, controls }) {
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('Semua');
  const [levelFilter, setLevelFilter] = useState('Semua');

  const enriched = threats.map(t => {
    const score = getRiskScore(t.likelihood, t.impact);
    const lvl = getRiskLevel(score);
    const vuln = vulns.find(v => v.id === t.vulnerabilityId);
    const asset = vuln ? assets.find(a => a.id === vuln.assetId) : null;
    const relatedControls = controls.filter(c => c.threatId === t.id);
    return { ...t, score, lvl, vuln, asset, controls: relatedControls };
  });

  const categories = ['Semua', ...new Set(threats.map(t=>t.category))];
  const filtered = enriched.filter(r => (filter==='Semua' || r.category===filter) && (levelFilter==='Semua' || r.lvl.level===levelFilter)).sort((a,b)=>b.score-a.score);

  const exportCSV = () => {
    const rows = [['ID','Ancaman','Kategori','Aset','Kerentanan','Likelihood','Impact','Skor','Level','Kontrol']];
    enriched.forEach(r => rows.push([r.id, r.name, r.category, r.asset?.name||'-', r.vuln?.name||'-', r.likelihood, r.impact, r.score, r.lvl.level, r.controls.map(c=>c.name).join('; ')||'Belum ada']));
    const csv = rows.map(row => row.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob(['\ufeff'+csv], {type:'text/csv;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `risk-register-${new Date().toISOString().split('T')[0]}.csv`;
    a.click(); URL.revokeObjectURL(url);
  };

  const exportPDF = () => {
    const win = window.open('', '_blank');
    const html = `<!DOCTYPE html><html><head><title>Risk Register</title><style>
      body{font-family:Georgia,serif;padding:40px;max-width:1100px;margin:auto;color:#1e293b}
      h1{font-size:28px;margin-bottom:5px}
      .sub{color:#64748b;margin-bottom:30px;font-size:14px}
      table{width:100%;border-collapse:collapse;font-size:11px}
      th{background:#0f172a;color:white;padding:10px;text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:0.5px}
      td{padding:8px;border-bottom:1px solid #e2e8f0;vertical-align:top}
      .high{background:#fef2f2;color:#be123c;padding:2px 8px;border-radius:4px;font-weight:bold;font-size:10px}
      .med{background:#fffbeb;color:#b45309;padding:2px 8px;border-radius:4px;font-weight:bold;font-size:10px}
      .low{background:#f0fdf4;color:#059669;padding:2px 8px;border-radius:4px;font-weight:bold;font-size:10px}
      @media print{body{padding:20px}}
    </style></head><body>
    <h1>Risk Register</h1><div class="sub">PT Top Mandiri Perkasa · Top Swalayan Kolaka · ${new Date().toLocaleDateString('id-ID')}</div>
    <table><thead><tr><th>#</th><th>Ancaman</th><th>Aset</th><th>Kerentanan</th><th>L</th><th>I</th><th>Skor</th><th>Level</th><th>Kontrol</th></tr></thead><tbody>
    ${enriched.map((r,i) => `<tr>
      <td>${i+1}</td><td><b>${r.name}</b><br><span style="color:#64748b;font-size:10px">${r.category}</span></td>
      <td>${r.asset?.name||'-'}</td><td>${r.vuln?.name||'-'}</td>
      <td>${r.likelihood}</td><td>${r.impact}</td><td><b>${r.score}</b></td>
      <td><span class="${r.lvl.level==='Tinggi'?'high':r.lvl.level==='Sedang'?'med':'low'}">${r.lvl.level}</span></td>
      <td>${r.controls.map(c=>c.name).join(', ')||'-'}</td>
    </tr>`).join('')}
    </tbody></table>
    <script>setTimeout(()=>window.print(),300)</script>
    </body></html>`;
    win.document.write(html); win.document.close();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-3xl text-white font-bold tracking-tight" style={{fontFamily:'Fraunces, Georgia, serif'}}>Risk Register</h2>
          <p className="text-slate-400 text-sm mt-1">Daftar lengkap risiko dengan drill-down dan ekspor</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium" style={{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>
            <Download className="w-4 h-4"/>Excel/CSV
          </button>
          <button onClick={exportPDF} className="flex items-center gap-2 px-4 py-2 rounded-lg text-slate-900 text-sm font-semibold" style={{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>
            <Download className="w-4 h-4"/>PDF
          </button>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-500"/>
          <span className="text-xs uppercase tracking-wider text-slate-500">Kategori</span>
        </div>
        {categories.map(c => (
          <button key={c} onClick={()=>setFilter(c)} className={`px-3 py-1 rounded-full text-xs font-medium ${filter===c?'text-slate-900':'text-slate-400'}`} style={filter===c?{background:'#fbbf24'}:{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>{c}</button>
        ))}
        <div className="ml-3 flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-slate-500">Level</span>
        </div>
        {['Semua','Tinggi','Sedang','Rendah'].map(l => (
          <button key={l} onClick={()=>setLevelFilter(l)} className={`px-3 py-1 rounded-full text-xs font-medium ${levelFilter===l?'text-slate-900':'text-slate-400'}`} style={levelFilter===l?{background:'#fbbf24'}:{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>{l}</button>
        ))}
      </div>

      <div className="rounded-2xl overflow-hidden" style={{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>
        <div className="grid grid-cols-12 gap-3 p-4 text-[10px] uppercase tracking-wider text-slate-500 font-bold" style={{background:'rgba(0,0,0,0.3)'}}>
          <div className="col-span-1">#</div>
          <div className="col-span-4">Ancaman</div>
          <div className="col-span-2">Aset</div>
          <div className="col-span-1 text-center">L</div>
          <div className="col-span-1 text-center">I</div>
          <div className="col-span-1 text-center">Skor</div>
          <div className="col-span-2">Level</div>
        </div>
        {filtered.map((r,i) => (
          <div key={r.id}>
            <button onClick={()=>setExpanded(expanded===r.id?null:r.id)} className="w-full grid grid-cols-12 gap-3 p-4 text-left text-sm transition-all hover:bg-white/5" style={{borderTop:'1px solid rgba(255,255,255,0.05)'}}>
              <div className="col-span-1 text-slate-500">{i+1}</div>
              <div className="col-span-4">
                <div className="text-white font-medium flex items-center gap-2">
                  {expanded===r.id ? <ChevronDown className="w-3 h-3"/> : <ChevronRight className="w-3 h-3"/>}
                  {r.name}
                </div>
                <div className="text-slate-500 text-xs ml-5">{r.category}</div>
              </div>
              <div className="col-span-2 text-slate-300 text-xs">{r.asset?.name || '-'}</div>
              <div className="col-span-1 text-center text-slate-300">{r.likelihood}</div>
              <div className="col-span-1 text-center text-slate-300">{r.impact}</div>
              <div className="col-span-1 text-center"><span className="font-bold text-white">{r.score}</span></div>
              <div className="col-span-2">
                <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded font-bold" style={{background: r.lvl.bg, color: r.lvl.text}}>{r.lvl.level}</span>
              </div>
            </button>
            {expanded===r.id && (
              <div className="p-5 space-y-4" style={{background:'rgba(0,0,0,0.3)', borderTop:'1px solid rgba(255,255,255,0.05)'}}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg" style={{background:'rgba(255,255,255,0.03)'}}>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">Deskripsi</div>
                    <div className="text-white text-xs">{r.description}</div>
                  </div>
                  <div className="p-3 rounded-lg" style={{background:'rgba(255,255,255,0.03)'}}>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">Rantai Risiko</div>
                    <div className="text-xs space-y-1">
                      <div><span className="text-slate-500">Aset:</span> <span className="text-white">{r.asset?.name||'-'}</span></div>
                      <div><span className="text-slate-500">Kerentanan:</span> <span className="text-white">{r.vuln?.name||'-'}</span></div>
                      <div><span className="text-slate-500">Ancaman:</span> <span className="text-white">{r.name}</span></div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">Kontrol Terkait ({r.controls.length})</div>
                  {r.controls.length > 0 ? (
                    <div className="space-y-2">
                      {r.controls.map(c => (
                        <div key={c.id} className="p-3 rounded-lg flex items-start gap-3" style={{background:'rgba(16,185,129,0.05)', border:'1px solid rgba(16,185,129,0.2)'}}>
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5"/>
                          <div>
                            <div className="text-white text-xs font-semibold">{c.name}</div>
                            <div className="text-slate-400 text-[11px]">{c.description}</div>
                            <div className="text-[10px] text-emerald-500 uppercase tracking-wider mt-1">{c.type} · {c.status}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : <div className="text-xs text-rose-400 p-3 rounded-lg" style={{background:'rgba(225,29,72,0.05)', border:'1px solid rgba(225,29,72,0.2)'}}>⚠ Belum ada kontrol untuk ancaman ini</div>}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============ CONTROL MANAGER ============
function ControlManager({ controls, setControls, threats, user }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name:'', threatId: threats[0]?.id||1, type:'Preventif', status:'Aktif', description:'' });
  const isAdmin = user.role === 'admin';

  const handleSave = () => {
    if (!form.name) return;
    setControls([...controls, {id: Date.now(), ...form, threatId: parseInt(form.threatId)}]);
    setForm({name:'', threatId:threats[0]?.id||1, type:'Preventif', status:'Aktif', description:''});
    setShowForm(false);
  };

  const typeColors = { 'Preventif':'#3b82f6', 'Detektif':'#f59e0b', 'Korektif':'#10b981' };

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl text-white font-bold tracking-tight" style={{fontFamily:'Fraunces, Georgia, serif'}}>Kontrol Risiko</h2>
          <p className="text-slate-400 text-sm mt-1">{controls.length} kontrol terhubung dengan ancaman</p>
        </div>
        {isAdmin && (
          <button onClick={()=>setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-slate-900 font-semibold text-sm" style={{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>
            <Plus className="w-4 h-4"/>Tambah Kontrol
          </button>
        )}
      </div>

      {showForm && (
        <div className="p-5 rounded-2xl" style={{background:'#1e293b', border:'1px solid #f59e0b40'}}>
          <div className="grid grid-cols-2 gap-3">
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Nama kontrol" className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}/>
            <select value={form.threatId} onChange={e=>setForm({...form,threatId:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              {threats.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              <option>Preventif</option><option>Detektif</option><option>Korektif</option>
            </select>
            <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} className="px-3 py-2 rounded-lg text-white text-sm outline-none" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}>
              <option>Aktif</option><option>Direncanakan</option><option>Tidak Aktif</option>
            </select>
            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Deskripsi" rows={2} className="px-3 py-2 rounded-lg text-white text-sm outline-none col-span-2" style={{background:'rgba(0,0,0,0.3)', border:'1px solid rgba(255,255,255,0.05)'}}/>
          </div>
          <button onClick={handleSave} className="mt-3 px-4 py-2 rounded-lg text-slate-900 text-sm font-semibold" style={{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>Simpan</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {controls.map(c => {
          const threat = threats.find(t=>t.id===c.threatId);
          const tColor = typeColors[c.type];
          return (
            <div key={c.id} className="p-5 rounded-2xl" style={{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:`${tColor}20`}}>
                    <Lock className="w-5 h-5" style={{color: tColor}}/>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{c.name}</div>
                    <div className="text-[10px] uppercase tracking-wider mt-0.5" style={{color: tColor}}>{c.type}</div>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded font-bold" style={{background:'#10b98120', color:'#10b981'}}>{c.status}</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed mb-3">{c.description}</p>
              {threat && (
                <div className="text-[11px] flex items-center gap-1 pt-3" style={{borderTop:'1px solid rgba(255,255,255,0.05)', color:'#94a3b8'}}>
                  <AlertTriangle className="w-3 h-3 text-rose-500"/>Ancaman: <span className="text-slate-300">{threat.name}</span>
                </div>
              )}
              {isAdmin && <button onClick={()=>setControls(controls.filter(x=>x.id!==c.id))} className="text-slate-500 hover:text-rose-500 text-xs mt-2 flex items-center gap-1"><Trash2 className="w-3 h-3"/>Hapus</button>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============ DOCUMENTATION ============
function Documentation() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-3xl text-white font-bold tracking-tight" style={{fontFamily:'Fraunces, Georgia, serif'}}>README · Dokumentasi</h2>
        <p className="text-slate-400 text-sm mt-1">Panduan penggunaan Risk Management Dashboard</p>
      </div>

      <div className="space-y-4">
        {[
          {
            title: 'Tentang Sistem',
            icon: Building2,
            content: (
              <div className="space-y-2 text-sm text-slate-300 leading-relaxed">
                <p>Dashboard ini adalah final project mata kuliah <b>Risk Management</b> berdasarkan studi kasus <b>PT Top Mandiri Perkasa</b> (Top Swalayan Kolaka), supermarket yang berdiri sejak tahun 2006 di Kolaka.</p>
                <p>Data risiko diperoleh dari wawancara langsung dengan pihak manajemen perusahaan, yang mengungkap profil aset, kerentanan, dan kontrol mitigasi yang sudah maupun perlu diterapkan.</p>
              </div>
            )
          },
          {
            title: 'Alur Logika Risk',
            icon: Target,
            content: (
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1.5 rounded-lg" style={{background:'#3b82f620', color:'#60a5fa'}}>Aset</span>
                  <ChevronRight className="w-4 h-4 text-slate-500"/>
                  <span className="px-3 py-1.5 rounded-lg" style={{background:'#f59e0b20', color:'#fbbf24'}}>Kerentanan</span>
                  <ChevronRight className="w-4 h-4 text-slate-500"/>
                  <span className="px-3 py-1.5 rounded-lg" style={{background:'#e11d4820', color:'#fb7185'}}>Ancaman</span>
                  <ChevronRight className="w-4 h-4 text-slate-500"/>
                  <span className="px-3 py-1.5 rounded-lg" style={{background:'#10b98120', color:'#34d399'}}>Kontrol</span>
                </div>
                <p className="text-xs text-slate-400">Setiap ancaman terhubung ke kerentanan yang mengeksposnya, dan setiap kerentanan terhubung ke aset yang dilindungi.</p>
              </div>
            )
          },
          {
            title: 'Perhitungan Risk Score',
            icon: TrendingUp,
            content: (
              <div className="text-sm text-slate-300 space-y-3">
                <div className="p-4 rounded-lg text-center" style={{background:'rgba(245,158,11,0.05)', border:'1px solid rgba(245,158,11,0.2)'}}>
                  <div className="text-amber-500 font-bold text-lg" style={{fontFamily:'Fraunces, Georgia, serif'}}>Risk Score = Likelihood × Impact</div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="p-3 rounded-lg" style={{background:'#10b98115', border:'1px solid #10b98140'}}>
                    <div className="text-emerald-400 font-bold">Rendah (1-2)</div>
                    <div className="text-slate-400 mt-1">Risiko dapat ditoleransi</div>
                  </div>
                  <div className="p-3 rounded-lg" style={{background:'#f59e0b15', border:'1px solid #f59e0b40'}}>
                    <div className="text-amber-400 font-bold">Sedang (3-4)</div>
                    <div className="text-slate-400 mt-1">Perlu pemantauan</div>
                  </div>
                  <div className="p-3 rounded-lg" style={{background:'#e11d4815', border:'1px solid #e11d4840'}}>
                    <div className="text-rose-400 font-bold">Tinggi (6-9)</div>
                    <div className="text-slate-400 mt-1">Tindakan segera</div>
                  </div>
                </div>
              </div>
            )
          },
          {
            title: 'Role & Akses',
            icon: User,
            content: (
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded-lg" style={{background:'rgba(245,158,11,0.05)', border:'1px solid rgba(245,158,11,0.2)'}}>
                  <div className="text-amber-500 font-bold mb-1">Admin</div>
                  <ul className="text-slate-400 text-xs space-y-1 list-disc list-inside">
                    <li>Tambah/edit/hapus semua data</li>
                    <li>Akses penuh ke semua fitur</li>
                    <li>Login: <span className="text-amber-500">admin / admin123</span></li>
                  </ul>
                </div>
                <div className="p-3 rounded-lg" style={{background:'rgba(59,130,246,0.05)', border:'1px solid rgba(59,130,246,0.2)'}}>
                  <div className="text-blue-400 font-bold mb-1">User</div>
                  <ul className="text-slate-400 text-xs space-y-1 list-disc list-inside">
                    <li>Hanya melihat data (read-only)</li>
                    <li>Dapat ekspor laporan</li>
                    <li>Login: <span className="text-blue-400">user / user123</span></li>
                  </ul>
                </div>
              </div>
            )
          },
          {
            title: 'Fitur Utama',
            icon: CheckCircle2,
            content: (
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                {['Asset Management (input & view)', 'Vulnerability Management', 'Threat Management', 'Relasi Asset → Vuln → Threat', 'Risk Score (L × I)', 'Risk Level otomatis', 'Risk Matrix 3×3 berwarna', 'Drill-down detail risiko', 'Filter by kategori & level', 'Control terhubung dengan ancaman', 'Export PDF & Excel/CSV', 'Login & role (Admin/User)'].map(f => (
                  <div key={f} className="flex items-start gap-2 p-2 rounded" style={{background:'rgba(16,185,129,0.05)'}}>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0"/>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            )
          },
          {
            title: 'Sumber Data',
            icon: BookOpen,
            content: (
              <div className="text-sm text-slate-300 space-y-2">
                <p>Hasil wawancara dengan manajemen PT Top Mandiri Perkasa, mencakup:</p>
                <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside ml-2">
                  <li>Profil bisnis & operasional supermarket</li>
                  <li>Sistem POS outsource & migrasi dari server lokal</li>
                  <li>Insiden mati lampu, server down, sinkronisasi stok</li>
                  <li>Kontrol existing: genset, antivirus, backup, login 3-tier, SOP</li>
                  <li>Profil ancaman eksternal & human error</li>
                </ul>
              </div>
            )
          },
        ].map((doc, i) => {
          const Icon = doc.icon;
          return (
            <div key={i} className="p-6 rounded-2xl" style={{background:'#1e293b', border:'1px solid rgba(255,255,255,0.05)'}}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{background:'linear-gradient(135deg, #fbbf24, #f59e0b)'}}>
                  <Icon className="w-4 h-4 text-slate-900"/>
                </div>
                <h3 className="text-white font-bold text-lg" style={{fontFamily: 'Fraunces, Georgia, serif'}}>{doc.title}</h3>
              </div>
              {doc.content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============ MAIN APP ============
function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [assets, setAssets] = useState(initialAssets);
  const [vulns, setVulns] = useState(initialVulnerabilities);
  const [threats, setThreats] = useState(initialThreats);
  const [controls, setControls] = useState(initialControls);

  if (!user) return <Login onLogin={setUser}/>;

  return (
    <div className="flex min-h-screen" style={{background: '#020617'}}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} onLogout={()=>setUser(null)}/>
      <main className="flex-1 p-8 overflow-y-auto" style={{maxHeight: '100vh'}}>
        {activeTab === 'overview' && <Overview assets={assets} vulns={vulns} threats={threats} controls={controls} setActiveTab={setActiveTab}/>}
        {activeTab === 'assets' && <AssetManager assets={assets} setAssets={setAssets} user={user}/>}
        {activeTab === 'vulnerabilities' && <VulnManager vulns={vulns} setVulns={setVulns} assets={assets} user={user}/>}
        {activeTab === 'threats' && <ThreatManager threats={threats} setThreats={setThreats} vulns={vulns} assets={assets} user={user}/>}
        {activeTab === 'matrix' && <RiskMatrix threats={threats}/>}
        {activeTab === 'register' && <RiskRegister threats={threats} vulns={vulns} assets={assets} controls={controls}/>}
        {activeTab === 'controls' && <ControlManager controls={controls} setControls={setControls} threats={threats} user={user}/>}
        {activeTab === 'docs' && <Documentation/>}
      </main>
    </div>
  );
}

// ============ MOUNT ============
const root = createRoot(document.getElementById('root'));
root.render(<App />);
