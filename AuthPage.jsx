// src/pages/AuthPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Sparkles, Eye, EyeOff, User, Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(searchParams.get('tab') === 'register' ? 'register' : 'login');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error("Barcha maydonlarni to'ldiring!"); return; }
    if (tab === 'register' && !form.name) { toast.error("Ismingizni kiriting!"); return; }
    if (form.password.length < 6) { toast.error("Parol kamida 6 ta belgi bo'lishi kerak!"); return; }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1200)); // Simulate API call

    // Demo: Create a mock user
    const user = {
      id: Date.now(),
      name: form.name || form.email.split('@')[0],
      email: form.email,
      balance: 0,
      role: 'student',
      createdAt: new Date().toISOString(),
    };

    login(user, 'demo-token-' + Date.now());
    toast.success(tab === 'login' ? "Xush kelibsiz! 👋" : "Ro'yxatdan muvaffaqiyatli o'tdingiz! 🎉");
    navigate('/');
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', paddingTop: '72px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      {/* Background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 60% 40%, rgba(139,92,246,0.1) 0%, transparent 60%)' }} />

      <div style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'linear-gradient(135deg, #8b5cf6, #ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(139,92,246,0.4)' }}>
              <Sparkles size={22} color="white" />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', fontWeight: 700, background: 'linear-gradient(135deg, #a78bfa, #f9a8d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              MavzuAI
            </span>
          </Link>
        </div>

        <div className="glass" style={{ borderRadius: '24px', padding: '40px', overflow: 'hidden' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', background: 'rgba(15,15,26,0.6)', borderRadius: '12px', padding: '4px', marginBottom: '32px' }}>
            {['login', 'register'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  flex: 1, padding: '10px', border: 'none', cursor: 'pointer',
                  borderRadius: '10px', fontSize: '14px', fontWeight: 600,
                  fontFamily: "'Manrope', sans-serif",
                  background: tab === t ? 'linear-gradient(135deg, #8b5cf6, #7c3aed)' : 'transparent',
                  color: tab === t ? 'white' : '#64748b',
                  transition: 'all 0.2s',
                }}
              >
                {t === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
              </button>
            ))}
          </div>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', fontWeight: 700, marginBottom: '6px' }}>
            {tab === 'login' ? 'Xush kelibsiz!' : 'Hisob yaratish'}
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '28px' }}>
            {tab === 'login' ? 'Hisobingizga kiring' : "Bepul ro'yxatdan o'ting"}
          </p>

          <form onSubmit={handleSubmit}>
            {tab === 'register' && (
              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#94a3b8', marginBottom: '8px', display: 'block' }}>Ismingiz</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
                  <input
                    className="input-field"
                    style={{ paddingLeft: '44px' }}
                    placeholder="Sardor Toshmatov"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>
              </div>
            )}

            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#94a3b8', marginBottom: '8px', display: 'block' }}>Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
                <input
                  className="input-field"
                  style={{ paddingLeft: '44px' }}
                  type="email"
                  placeholder="email@mail.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div style={{ marginBottom: '28px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#94a3b8', marginBottom: '8px', display: 'block' }}>Parol</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#475569' }} />
                <input
                  className="input-field"
                  style={{ paddingLeft: '44px', paddingRight: '44px' }}
                  type={showPass ? 'text' : 'password'}
                  placeholder="Kamida 6 ta belgi"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#475569', cursor: 'pointer', display: 'flex' }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ width: '100%', padding: '16px', fontSize: '15px', opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              {loading ? (
                <>
                  <div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin-slow 0.8s linear infinite' }} />
                  Yuklanmoqda...
                </>
              ) : (
                tab === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"
              )}
            </button>
          </form>

          <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(139,92,246,0.08)', borderRadius: '12px', border: '1px solid rgba(139,92,246,0.15)' }}>
            <p style={{ fontSize: '12px', color: '#64748b', textAlign: 'center', lineHeight: 1.6 }}>
              🔒 Demo versiya — haqiqiy autentifikatsiya uchun backend server ulash kerak.
              Hozircha localStorage orqali ishlamoqda.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
