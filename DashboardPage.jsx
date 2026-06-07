// src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Clock, CheckCircle2, Sparkles, PlusCircle, Trash2, Download } from 'lucide-react';

const FORMAT_ICONS = {
  pptx: '📊', docx: '📄', pdf: '📑', txt: '📝',
};
const FORMAT_COLORS = {
  pptx: '#f97316', docx: '#3b82f6', pdf: '#ef4444', txt: '#22c55e',
};
const LANG_LABELS = { uz: "O'zbek", ru: "Rus", en: "Ingliz" };

export default function DashboardPage() {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const h = JSON.parse(localStorage.getItem('mavzuai-history') || '[]');
    setHistory(h);
  }, []);

  const deleteItem = (id) => {
    const updated = history.filter(h => h.id !== id);
    setHistory(updated);
    localStorage.setItem('mavzuai-history', JSON.stringify(updated));
  };

  const totalSpent = history.filter(h => h.status === 'completed').length * 7000;

  return (
    <div style={{ minHeight: '100vh', paddingTop: '72px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '48px 24px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '38px', fontWeight: 700, marginBottom: '8px' }}>
              Dashboard
            </h1>
            <p style={{ color: '#64748b' }}>So'rovlar tarixi va statistika</p>
          </div>
          <Link to="/generate">
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PlusCircle size={18} /> Yangi material
            </button>
          </Link>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '40px' }}>
          {[
            { icon: <FileText size={20} />, label: "Jami so'rovlar", value: history.length, color: '#a78bfa' },
            { icon: <CheckCircle2 size={20} />, label: "Bajarilgan", value: history.filter(h => h.status === 'completed').length, color: '#22c55e' },
            { icon: <Clock size={20} />, label: "Umumiy to'lov", value: `${totalSpent.toLocaleString()} so'm`, color: '#f59e0b' },
          ].map((s, i) => (
            <div key={i} className="glass" style={{ padding: '24px', borderRadius: '16px' }}>
              <div style={{ color: s.color, marginBottom: '12px' }}>{s.icon}</div>
              <div style={{ fontSize: '28px', fontWeight: 800, color: s.color, marginBottom: '4px' }}>{s.value}</div>
              <div style={{ color: '#64748b', fontSize: '14px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* History */}
        <div className="glass" style={{ borderRadius: '20px', overflow: 'hidden' }}>
          <div style={{ padding: '24px 28px', borderBottom: '1px solid rgba(139,92,246,0.1)' }}>
            <h2 style={{ fontWeight: 700, fontSize: '18px' }}>So'rovlar tarixi</h2>
          </div>

          {history.length === 0 ? (
            <div style={{ padding: '80px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
              <p style={{ color: '#64748b', marginBottom: '24px' }}>Hali hech qanday so'rov yo'q</p>
              <Link to="/generate">
                <button className="btn-primary">Birinchi materialingizni yarating</button>
              </Link>
            </div>
          ) : (
            <div>
              {history.map((item, i) => (
                <div key={item.id} style={{
                  padding: '20px 28px',
                  borderBottom: i < history.length - 1 ? '1px solid rgba(139,92,246,0.08)' : 'none',
                  display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap',
                  transition: 'background 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(139,92,246,0.03)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: '12px', flexShrink: 0,
                    background: `${FORMAT_COLORS[item.format] || '#8b5cf6'}20`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '22px',
                  }}>
                    {FORMAT_ICONS[item.format] || '📄'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.topic}
                    </div>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '12px', color: FORMAT_COLORS[item.format] || '#a78bfa', fontWeight: 600 }}>
                        {item.format?.toUpperCase()}
                      </span>
                      <span style={{ fontSize: '12px', color: '#64748b' }}>
                        {LANG_LABELS[item.language] || item.language}
                      </span>
                      <span style={{ fontSize: '12px', color: '#475569' }}>
                        {new Date(item.date).toLocaleDateString('uz-UZ', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                      padding: '4px 12px', borderRadius: '50px',
                      background: item.status === 'completed' ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)',
                      color: item.status === 'completed' ? '#22c55e' : '#f59e0b',
                      fontSize: '12px', fontWeight: 600,
                    }}>
                      {item.status === 'completed' ? '✓ Bajarildi' : 'Kutilmoqda'}
                    </div>
                    <span style={{ color: '#64748b', fontSize: '13px', fontWeight: 600 }}>7 000 so'm</span>
                    <button
                      onClick={() => deleteItem(item.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#475569', padding: '4px', borderRadius: '6px', display: 'flex' }}
                      title="O'chirish"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
