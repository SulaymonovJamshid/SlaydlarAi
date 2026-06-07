// src/pages/GeneratePage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles, FileText, Presentation, ChevronRight,
  AlertCircle, BookOpen, Languages, ListChecks, Settings2
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

const FORMATS = [
  { id: 'pptx', label: 'PowerPoint', emoji: '📊', ext: '.pptx', color: '#f97316', desc: "Vizual slaydlar prezentatsiyasi" },
  { id: 'docx', label: 'Word Hujjat', emoji: '📄', ext: '.docx', color: '#3b82f6', desc: "Rasmiy Word hujjati" },
  { id: 'pdf', label: 'PDF', emoji: '📑', ext: '.pdf', color: '#ef4444', desc: "Tayyor chop etish formati" },
  { id: 'txt', label: 'Matn (TXT)', emoji: '📝', ext: '.txt', color: '#22c55e', desc: "Oddiy matn formatida" },
];

const LANGUAGES = [
  { id: 'uz', label: "O'zbekcha" },
  { id: 'ru', label: "Ruscha" },
  { id: 'en', label: "Inglizcha" },
];

const SLIDE_COUNTS = [5, 8, 10, 12, 15, 20];

const PRICE = 7000;

export default function GeneratePage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [form, setForm] = useState({
    topic: '',
    format: 'pptx',
    language: 'uz',
    slideCount: 10,
    additionalInfo: '',
  });

  const selectedFormat = FORMATS.find(f => f.id === form.format);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.topic.trim()) {
      toast.error("Iltimos, mavzuni kiriting!");
      return;
    }
    if (form.topic.trim().length < 5) {
      toast.error("Mavzu kamida 5 ta harfdan iborat bo'lishi kerak!");
      return;
    }

    // Store form data and navigate to payment
    sessionStorage.setItem('generateForm', JSON.stringify(form));
    navigate('/payment');
  };

  return (
    <div style={{ minHeight: '100vh', paddingTop: '72px', position: 'relative' }}>
      {/* Background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 30% 20%, rgba(139,92,246,0.08) 0%, transparent 60%)',
      }} />

      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '48px 24px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)',
            borderRadius: '50px', padding: '8px 18px', marginBottom: '24px',
            fontSize: '13px', color: '#a78bfa', fontWeight: 600,
          }}>
            <Sparkles size={14} /> AI yordamida yaratish
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '42px', fontWeight: 700, marginBottom: '12px' }}>
            Material yaratish
          </h1>
          <p style={{ color: '#64748b', fontSize: '16px' }}>
            Mavzuni kiriting va format tanlang — AI bir necha soniyada tayyor qiladi
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Topic Input */}
          <div className="glass" style={{ borderRadius: '20px', padding: '32px', marginBottom: '20px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '16px', fontSize: '15px' }}>
              <BookOpen size={18} color="#a78bfa" />
              Mavzu
            </label>
            <textarea
              className="input-field"
              placeholder="Masalan: Fotosintez jarayoni va uning ahamiyati, Ikkinchi Jahon Urushi sabablari, Python dasturlash asoslari..."
              value={form.topic}
              onChange={e => setForm({ ...form, topic: e.target.value })}
              style={{ minHeight: '120px', resize: 'vertical', lineHeight: 1.6 }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
              <span style={{ fontSize: '12px', color: '#475569' }}>
                Mavzuni qanchalik batafsil yozsangiz, shuncha yaxshi natija bo'ladi
              </span>
              <span style={{ fontSize: '12px', color: form.topic.length > 500 ? '#ef4444' : '#475569' }}>
                {form.topic.length}/500
              </span>
            </div>
          </div>

          {/* Format Selection */}
          <div className="glass" style={{ borderRadius: '20px', padding: '32px', marginBottom: '20px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '20px', fontSize: '15px' }}>
              <FileText size={18} color="#a78bfa" />
              Format tanlang
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}>
              {FORMATS.map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setForm({ ...form, format: f.id })}
                  style={{
                    padding: '20px 16px',
                    borderRadius: '14px',
                    border: form.format === f.id ? `2px solid ${f.color}` : '1px solid rgba(139,92,246,0.15)',
                    background: form.format === f.id ? `${f.color}15` : 'rgba(15,15,26,0.5)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease',
                    transform: form.format === f.id ? 'scale(1.02)' : 'scale(1)',
                  }}
                >
                  <div style={{ fontSize: '28px', marginBottom: '8px' }}>{f.emoji}</div>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: form.format === f.id ? f.color : '#f1f5f9', marginBottom: '4px' }}>
                    {f.label}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>{f.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Settings Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            {/* Language */}
            <div className="glass" style={{ borderRadius: '20px', padding: '28px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '16px', fontSize: '15px' }}>
                <Languages size={18} color="#a78bfa" />
                Til
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {LANGUAGES.map(l => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setForm({ ...form, language: l.id })}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '10px',
                      border: form.language === l.id ? '1px solid #8b5cf6' : '1px solid rgba(139,92,246,0.12)',
                      background: form.language === l.id ? 'rgba(139,92,246,0.15)' : 'transparent',
                      color: form.language === l.id ? '#a78bfa' : '#94a3b8',
                      cursor: 'pointer',
                      fontWeight: form.language === l.id ? 700 : 400,
                      fontSize: '14px',
                      textAlign: 'left',
                      transition: 'all 0.2s',
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Slide Count (only for PPT) */}
            <div className="glass" style={{ borderRadius: '20px', padding: '28px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '16px', fontSize: '15px' }}>
                <ListChecks size={18} color="#a78bfa" />
                {form.format === 'pptx' ? 'Slaydlar soni' : 'Sahifalar / hajm'}
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {SLIDE_COUNTS.map(count => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setForm({ ...form, slideCount: count })}
                    style={{
                      padding: '12px 8px',
                      borderRadius: '10px',
                      border: form.slideCount === count ? '1px solid #8b5cf6' : '1px solid rgba(139,92,246,0.12)',
                      background: form.slideCount === count ? 'rgba(139,92,246,0.15)' : 'transparent',
                      color: form.slideCount === count ? '#a78bfa' : '#94a3b8',
                      cursor: 'pointer',
                      fontWeight: form.slideCount === count ? 700 : 400,
                      fontSize: '14px',
                      transition: 'all 0.2s',
                    }}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="glass" style={{ borderRadius: '20px', padding: '28px', marginBottom: '28px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '14px', fontSize: '15px' }}>
              <Settings2 size={18} color="#a78bfa" />
              Qo'shimcha ko'rsatmalar (ixtiyoriy)
            </label>
            <textarea
              className="input-field"
              placeholder="Masalan: 5-sinf o'quvchilari uchun, rasm va diagrammalar ko'p bo'lsin, kirish va xulosa qo'shilsin..."
              value={form.additionalInfo}
              onChange={e => setForm({ ...form, additionalInfo: e.target.value })}
              style={{ minHeight: '90px', resize: 'vertical', lineHeight: 1.6 }}
            />
          </div>

          {/* Price Summary */}
          <div className="glass" style={{
            borderRadius: '20px', padding: '24px 32px',
            marginBottom: '24px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '16px',
          }}>
            <div>
              <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '4px' }}>Jami to'lov</div>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#a78bfa' }}>
                7 000 so'm
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <div style={{
                padding: '6px 14px', borderRadius: '8px',
                background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)',
                fontSize: '13px', fontWeight: 600, color: '#a78bfa',
              }}>
                {selectedFormat?.emoji} {selectedFormat?.label}
              </div>
              <div style={{
                padding: '6px 14px', borderRadius: '8px',
                background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)',
                fontSize: '13px', fontWeight: 600, color: '#a78bfa',
              }}>
                {LANGUAGES.find(l => l.id === form.language)?.label}
              </div>
              <div style={{
                padding: '6px 14px', borderRadius: '8px',
                background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)',
                fontSize: '13px', fontWeight: 600, color: '#a78bfa',
              }}>
                {form.slideCount} {form.format === 'pptx' ? 'slayd' : 'sahifa'}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{
              width: '100%', padding: '18px',
              fontSize: '16px', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: '10px',
            }}
          >
            <Sparkles size={18} />
            To'lovga o'tish — 7 000 so'm
            <ChevronRight size={18} />
          </button>

          <p style={{ textAlign: 'center', color: '#475569', fontSize: '13px', marginTop: '16px' }}>
            To'lovdan so'ng AI darhol material yaratishni boshlaydi
          </p>
        </form>
      </div>
    </div>
  );
}
