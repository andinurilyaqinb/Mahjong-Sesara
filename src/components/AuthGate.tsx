import React, { useState } from 'react';
import { LogIn, Smartphone, UserPlus } from 'lucide-react';
import type { PlayerProfile } from '../shared/mahjongTypes.ts';

interface AuthGateProps {
  inviteCode: string | null;
  noticeMsg: string | null;
  onAuthenticated: (token: string, profile: PlayerProfile) => void;
}

export const AuthGate: React.FC<AuthGateProps> = ({
  inviteCode,
  noticeMsg,
  onAuthenticated,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const body =
        mode === 'register'
          ? { username, name: displayName || username, password }
          : { username, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as {
        token?: string;
        profile?: PlayerProfile;
        error?: string;
      };
      if (!res.ok || !data.token || !data.profile) {
        setError(data.error ?? 'Gagal memproses akun.');
        return;
      }
      onAuthenticated(data.token, data.profile);
    } catch {
      setError('Tidak dapat terhubung ke server Sesara Mahjong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0E1311] text-[#F5F2EB] flex flex-col justify-center px-4 py-8">
      <div className="max-w-4xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Editorial Brand Intro */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-3">
            <img
              src="/src/assets/images/mahjong_emblem_master_1796913368619.jpg"
              alt="Lambang Sesara Mahjong"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-cover border border-[#D4A853]/40"
            />
            <div>
              <h1 className="font-display text-3xl font-bold text-[#FAF6EE]">
                Sesara Mahjong
              </h1>
              <p className="text-xs text-[#D4A853]">
                Riichi Mahjong Online · 1 HP = 1 Pemain
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#D2CDC2] leading-relaxed">
            Setiap pemain masuk dengan <strong>1 akun unik</strong> di HP masing-masing untuk mengontrol ubin, mendeklarasikan Riichi, atau mengklaim Chi, Pon, dan Kan secara real-time.
          </p>

          <div className="space-y-2.5 text-xs text-[#B8B2A6] border-t border-white/10 pt-4">
            <div className="flex items-start gap-2.5">
              <Smartphone className="w-4 h-4 text-[#D4A853] shrink-0 mt-0.5" />
              <span>
                <strong>Mode Kontroler HP + Layar Pusat:</strong> Buka Meja Pusat di laptop/TV untuk menampilkan papan utama & kode QR, lalu sambungkan hingga 4 HP teman.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Smartphone className="w-4 h-4 text-[#D4A853] shrink-0 mt-0.5" />
              <span>
                <strong>Mode Online Langsung:</strong> Main dari jarak jauh langsung lewat HP masing-masing dengan matchmaking otomatis dan klasemen Elo.
              </span>
            </div>
          </div>
        </div>

        {/* Right: Auth Card */}
        <div className="lg:col-span-6 bg-[#141B18] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl">
          {inviteCode && (
            <div className="p-3 rounded-lg bg-[#D4A853]/15 border border-[#D4A853]/40 text-xs text-[#FAF6EE]">
              Anda diundang bergabung ke meja <strong className="font-mono text-[#D4A853]">{inviteCode}</strong>. Masuk atau buat akun pemain untuk langsung masuk ke kursi.
            </div>
          )}

          {noticeMsg && (
            <div className="p-3 rounded-lg bg-[#C83E2B]/15 border border-[#C83E2B]/40 text-xs text-[#F5C2B8]">
              {noticeMsg}
            </div>
          )}

          <div className="grid grid-cols-2 gap-1 p-1 bg-[#0E1311] rounded-lg border border-white/10">
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`min-h-[44px] text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#D4A853] text-[#111714]'
                  : 'text-[#B8B2A6] hover:text-white'
              }`}
            >
              Buat Akun Baru
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`min-h-[44px] text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#D4A853] text-[#111714]'
                  : 'text-[#B8B2A6] hover:text-white'
              }`}
            >
              Masuk Akun
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-1.5 text-xs">
              <span className="text-[#B8B2A6]">Username Akun (huruf kecil/angka, tanpa spasi)</span>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                placeholder="contoh: andi_sesara"
                maxLength={20}
                className="w-full min-h-[44px] bg-[#0E1311] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#6E695F] focus:outline-none focus:border-[#D4A853]"
              />
            </label>

            {mode === 'register' && (
              <label className="block space-y-1.5 text-xs">
                <span className="text-[#B8B2A6]">Nama Tampilan di Meja</span>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="contoh: Andi Pratama"
                  maxLength={24}
                  className="w-full min-h-[44px] bg-[#0E1311] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#6E695F] focus:outline-none focus:border-[#D4A853]"
                />
              </label>
            )}

            <label className="block space-y-1.5 text-xs">
              <span className="text-[#B8B2A6]">Kata Sandi / PIN (min. 4 karakter)</span>
              <input
                type="password"
                required
                minLength={4}
                maxLength={64}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••"
                className="w-full min-h-[44px] bg-[#0E1311] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-[#FAF6EE] placeholder:text-[#6E695F] focus:outline-none focus:border-[#D4A853]"
              />
            </label>

            {error && (
              <div className="p-3 rounded-lg bg-[#C83E2B]/15 border border-[#C83E2B]/40 text-xs text-[#F5C2B8]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] rounded-xl bg-[#D4A853] hover:bg-[#E1B765] text-[#111714] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {mode === 'register' ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
              {submitting
                ? 'Memproses...'
                : mode === 'register'
                ? 'Daftar & Masuk sebagai Pemain'
                : 'Masuk ke Sesara Mahjong'}
            </button>

            <p className="text-[11px] text-[#8E887C] text-center">
              Aturan 1 akun per HP: masuk di perangkat baru akan otomatis mengeluarkan sesi di perangkat lama.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
