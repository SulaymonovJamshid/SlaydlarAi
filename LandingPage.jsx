// src/pages/LandingPage.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, FileText, Presentation, FileType2,
  Zap, Shield, Clock, Star, ArrowRight, CheckCircle2, Brain
} from 'lucide-react';

const FEATURES = [
  { icon: <Brain size={22} />, title: "Claude AI kuchi", desc: "Anthropic'ning eng ilg'or modeli yordamida professional kontent yaratiladi" },
  { icon: <Zap size={22} />, title: "Tezkor natija", desc: "Bir necha soniyada tayyor prezentatsiya, hujjat yoki PDF" },
  { icon: <Shield size={22} />, title: "Xavfsiz to'lov", desc: "Click, Payme, Uzum orqali xavfsiz va tez to'lov" },
  { icon: <Clock size={22} />, title: "24/7 mavjud", desc: "Istalgan vaqt, istalgan mavzuda yordam olasiz" },
];

const FORMATS = [
  { icon: "📊", label: "PowerPoint", ext: ".pptx", color: "#f97316", desc: "Chiroyli slaydlar" },
  { icon: "📄", label: "Word", ext: ".docx", color: "#3b82f6", desc: "Rasmiy hujjat" },
  { icon: "📑", label: "PDF", ext: ".pdf", color: "#ef4444", desc: "Tayyor chop etish" },
  { icon: "📝", label: "Text Doc", ext: ".txt", color: "#22c55e", desc: "Oddiy matn" },
];

const STEPS = [
  { num: "01", title: "Mavzuni kiriting", desc: "Qaysi mavzuda material kerakligini yozing" },
  { num: "02", title: "Format tanlang", desc: "PPT, Word, PDF yoki Text — siz tanlaysiz" },
  { num: "03", title: "To'lovni amalga oshiring", desc: "Atigi 7 000 so'm — Click, Payme yoki Uzum" },
  { num: "04", title: "Yuklab oling", desc: "Tayyor faylni bir zumda yuklab oling" },
];

export default function LandingPage() {
  const orb1 = useRef(null);
  const orb2 = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      if (orb1.current) {
        orb1.current.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
      }
      if (orb2.current) {
        orb2.current.style.transform = `translate(${-x * 20}px, ${-y * 20}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div style={{ minHeight: '100vh', paddingTop: '72px' }}>
      {/* Background orbs */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <div ref={orb1} style={{
          position: 'absolute', top: '10%', left: '15%',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
          borderRadius: '50%', transition: 'transform 0.3s ease',
        }} />
        <div ref={orb2} style={{
          position: 'absolute', bottom: '20%', right: '10%',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)',
          borderRadius: '50%', transition: 'transform 0.3s ease',
        }} />
      </div>

      {/* HERO */}
      <section style={{ position: 'relative', zIndex: 1, padding: '100px 24px 80px', textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '50px', padding: '8px 18px', marginBottom: '32px',
          fontSize: '13px', color: '#a78bfa', fontWeight: 600,
          animation: 'fadeInUp 0.5s ease forwards',
        }}>
          <Sparkles size={14} />
          Sun'iy intellekt yordamida professional kontent yarating
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(42px, 7vw, 80px)',
          fontWeight: 700,
          lineHeight: 1.1,
          marginBottom: '24px',
          animation: 'fadeInUp 0.6s 0.1s ease both',
        }}>
          Har qanday mavzuga{' '}
          <span style={{
            background: 'linear-gradient(135deg, #a78bfa 0%, #ec4899 50%, #f59e0b 100%)',
            backgroundSize: '200% 200%',
            animation: 'gradient-shift 4s ease infinite, fadeInUp 0.6s 0.1s ease both',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            professional material
          </span>
        </h1>

        <p style={{
          fontSize: '18px', color: '#94a3b8', maxWidth: '580px', margin: '0 auto 48px',
          lineHeight: 1.7, animation: 'fadeInUp 0.6s 0.2s ease both',
        }}>
          Talabalar uchun yaratilgan AI platforma. Mavzuni kiriting — biz prezentatsiya,
          Word hujjat yoki PDF tayyorlab beramiz. Atigi <strong style={{ color: '#a78bfa' }}>7 000 so'm</strong>.
        </p>

        <div style={{
          display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap',
          animation: 'fadeInUp 0.6s 0.3s ease both',
        }}>
          <Link to="/generate" style={{ textDecoration: 'none' }}>
            <button className="btn-primary" style={{
              padding: '16px 40px', fontSize: '16px',
              display: 'flex', alignItems: 'center', gap: '8px',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }}>
              <Sparkles size={18} /> Hoziroq boshlash
            </button>
          </Link>
          <a href="#how-it-works" style={{ textDecoration: 'none' }}>
            <button className="btn-secondary" style={{ padding: '16px 40px', fontSize: '16px' }}>
              Qanday ishlaydi?
            </button>
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: '48px', justifyContent: 'center', marginTop: '64px',
          flexWrap: 'wrap', animation: 'fadeInUp 0.6s 0.4s ease both',
        }}>
          {[
            { val: '5,000+', label: 'Bajarilgan so\'rovlar' },
            { val: '4.9★', label: 'O\'rtacha reyting' },
            { val: '7 000', label: 'So\'m / so\'rov' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#a78bfa' }}>{s.val}</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FORMAT CARDS */}
      <section style={{ position: 'relative', zIndex: 1, padding: '60px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          {FORMATS.map((f, i) => (
            <div key={i} className="glass" style={{
              padding: '28px', borderRadius: '20px',
              transition: 'all 0.3s ease',
              cursor: 'default',
              animationDelay: `${i * 0.1}s`,
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = f.color;
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = `0 20px 40px ${f.color}20`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '';
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '';
              }}
            >
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>{f.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '18px', marginBottom: '4px' }}>{f.label}</div>
              <div style={{ color: f.color, fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>{f.ext}</div>
              <div style={{ color: '#64748b', fontSize: '14px' }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ position: 'relative', zIndex: 1, padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '42px', fontWeight: 700, marginBottom: '16px' }}>
            Qanday ishlaydi?
          </h2>
          <p style={{ color: '#64748b', fontSize: '16px' }}>To'rt oddiy qadam bilan tayyor materialga ega bo'ling</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
          {STEPS.map((step, i) => (
            <div key={i} className="glass" style={{ padding: '32px 24px', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: '-10px', right: '-10px',
                fontSize: '80px', fontWeight: 800, color: 'rgba(139,92,246,0.05)',
                fontFamily: "'Playfair Display', serif",
                lineHeight: 1,
              }}>{step.num}</div>
              <div style={{ color: '#a78bfa', fontSize: '13px', fontWeight: 700, marginBottom: '12px', letterSpacing: '2px' }}>
                {step.num}
              </div>
              <div style={{ fontWeight: 700, fontSize: '18px', marginBottom: '10px' }}>{step.title}</div>
              <div style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>{step.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ position: 'relative', zIndex: 1, padding: '60px 24px 80px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          {FEATURES.map((f, i) => (
            <div key={i} className="glass" style={{ padding: '28px', borderRadius: '20px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#a78bfa', marginBottom: '16px',
              }}>{f.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '8px' }}>{f.title}</div>
              <div style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        position: 'relative', zIndex: 1, padding: '80px 24px',
        textAlign: 'center',
      }}>
        <div style={{
          maxWidth: '650px', margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(236,72,153,0.05))',
          border: '1px solid rgba(139,92,246,0.2)',
          borderRadius: '28px', padding: '60px 40px',
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🚀</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '36px', fontWeight: 700, marginBottom: '16px' }}>
            Bugun boshlang!
          </h2>
          <p style={{ color: '#94a3b8', marginBottom: '36px', lineHeight: 1.7 }}>
            Minglab talabalar ishlatayotgan AI platformasiga qo'shiling. Birinchi so'rovingizni yuboring!
          </p>
          <Link to="/generate" style={{ textDecoration: 'none' }}>
            <button className="btn-primary" style={{ padding: '16px 48px', fontSize: '16px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              Bepul sinab ko'ring <ArrowRight size={18} />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid rgba(139,92,246,0.1)',
        padding: '32px 24px',
        textAlign: 'center',
        color: '#475569',
        fontSize: '14px',
        position: 'relative', zIndex: 1,
      }}>
        © 2025 MavzuAI · Barcha huquqlar himoyalangan · Toshkent, O'zbekiston
      </footer>
    </div>
  );
}
