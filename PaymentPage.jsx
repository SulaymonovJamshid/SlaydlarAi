// src/pages/PaymentPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard, ShieldCheck, Clock, CheckCircle2,
  Sparkles, Download, ArrowLeft, Loader2, AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const PAYMENT_METHODS = [
  {
    id: 'click',
    name: 'Click',
    logo: '🔵',
    color: '#0EA5E9',
    desc: "O'zbekistonning eng mashhur to'lov tizimi",
  },
  {
    id: 'payme',
    name: 'Payme',
    logo: '🟢',
    color: '#22C55E',
    desc: "Payme kartangiz orqali tez to'lov",
  },
  {
    id: 'uzum',
    name: 'Uzum Bank',
    logo: '🟣',
    color: '#A855F7',
    desc: "Uzum Bank va Apelsin orqali to'lov",
  },
];

const STEPS_LOADING = [
  "Mavzu tahlil qilinmoqda...",
  "AI kontent yaratmoqda...",
  "Slaydlar formatlanmoqda...",
  "Fayl tayyorlanmoqda...",
  "Yuklab olishga tayyor!",
];

async function callClaudeAPI(form) {
  const formatPrompts = {
    pptx: `Create a detailed PowerPoint presentation outline with ${form.slideCount} slides about "${form.topic}". Language: ${form.language === 'uz' ? "Uzbek" : form.language === 'ru' ? "Russian" : "English"}. ${form.additionalInfo ? "Additional requirements: " + form.additionalInfo : ""}

Return ONLY a JSON object with this structure (no markdown, no explanation):
{
  "title": "Presentation title",
  "subtitle": "Subtitle",
  "slides": [
    {
      "slideNumber": 1,
      "title": "Slide title",
      "content": ["Point 1", "Point 2", "Point 3"],
      "notes": "Speaker notes for this slide"
    }
  ]
}`,

    docx: `Write a comprehensive Word document about "${form.topic}" with approximately ${form.slideCount * 2} paragraphs. Language: ${form.language === 'uz' ? "Uzbek" : form.language === 'ru' ? "Russian" : "English"}. ${form.additionalInfo ? "Additional requirements: " + form.additionalInfo : ""}

Return ONLY a JSON object with this structure:
{
  "title": "Document title",
  "sections": [
    {
      "heading": "Section heading",
      "content": "Full paragraph text here..."
    }
  ]
}`,

    pdf: `Write a comprehensive report/document about "${form.topic}" in ${form.slideCount} sections. Language: ${form.language === 'uz' ? "Uzbek" : form.language === 'ru' ? "Russian" : "English"}. ${form.additionalInfo ? "Additional requirements: " + form.additionalInfo : ""}

Return ONLY a JSON object:
{
  "title": "Report title",
  "subtitle": "Subtitle or date",
  "sections": [
    {
      "heading": "Section title",
      "content": "Detailed content for this section..."
    }
  ],
  "conclusion": "Conclusion text"
}`,

    txt: `Write a comprehensive text document about "${form.topic}" with ${form.slideCount} main points. Language: ${form.language === 'uz' ? "Uzbek" : form.language === 'ru' ? "Russian" : "English"}. ${form.additionalInfo ? "Additional requirements: " + form.additionalInfo : ""}

Return ONLY a JSON object:
{
  "title": "Document title",
  "content": "Full text content here with proper paragraphs and structure..."
}`,
  };

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4000,
      messages: [
        {
          role: "user",
          content: formatPrompts[form.format] || formatPrompts.txt,
        },
      ],
    }),
  });

  const data = await response.json();
  const text = data.content?.[0]?.text || '';

  try {
    const clean = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(clean);
  } catch {
    return { title: form.topic, content: text };
  }
}

function generatePPTXContent(data, form) {
  // Generate HTML-based PPT preview (downloadable HTML)
  const slides = data.slides || [];
  const slidesHTML = slides.map((slide, i) => `
    <div class="slide" style="
      page-break-after: always;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 60px;
      background: ${i === 0 ? 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)' : i % 2 === 0 ? '#0f0f2e' : '#0a0a1f'};
      color: white;
      font-family: Arial, sans-serif;
      position: relative;
      overflow: hidden;
    ">
      <div style="position: absolute; top: 20px; right: 30px; color: rgba(255,255,255,0.3); font-size: 14px;">${i + 1} / ${slides.length}</div>
      ${i === 0 ? `
        <div style="color: #a78bfa; font-size: 14px; font-weight: 600; letter-spacing: 3px; margin-bottom: 20px; text-transform: uppercase;">Prezentatsiya</div>
        <h1 style="font-size: 52px; font-weight: 800; margin: 0 0 20px; line-height: 1.1; background: linear-gradient(135deg, #a78bfa, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${slide.title}</h1>
        <p style="font-size: 22px; color: rgba(255,255,255,0.6);">${slide.content?.[0] || data.subtitle || ''}</p>
      ` : `
        <h2 style="font-size: 36px; font-weight: 700; color: #a78bfa; margin: 0 0 30px;">${slide.title}</h2>
        <ul style="list-style: none; padding: 0; margin: 0;">
          ${(slide.content || []).map(point => `
            <li style="display: flex; align-items: flex-start; gap: 16px; margin-bottom: 20px; font-size: 20px; line-height: 1.5;">
              <span style="color: #ec4899; font-size: 24px; flex-shrink: 0;">◆</span>
              <span>${point}</span>
            </li>
          `).join('')}
        </ul>
        ${slide.notes ? `<div style="position: absolute; bottom: 20px; left: 60px; right: 60px; color: rgba(255,255,255,0.3); font-size: 13px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 12px;">${slide.notes}</div>` : ''}
      `}
    </div>
  `).join('');

  return `<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>${data.title}</title>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { background: #000; }
@media screen { .slide { max-width: 1200px; margin: 20px auto; border-radius: 16px; box-shadow: 0 20px 60px rgba(0,0,0,0.5); } }
@media print { .slide { border-radius: 0; box-shadow: none; margin: 0; } }
</style>
</head>
<body>${slidesHTML}</body>
</html>`;
}

function generateDOCXContent(data) {
  const sections = data.sections || [];
  return `<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>${data.title}</title>
<style>
body { font-family: 'Times New Roman', serif; max-width: 800px; margin: 60px auto; padding: 40px; color: #1a1a2e; line-height: 1.8; font-size: 14px; }
h1 { font-size: 28px; text-align: center; color: #2d1b69; margin-bottom: 8px; font-weight: 700; }
.subtitle { text-align: center; color: #64748b; margin-bottom: 40px; font-style: italic; }
h2 { font-size: 18px; color: #2d1b69; margin: 32px 0 12px; border-left: 4px solid #8b5cf6; padding-left: 12px; }
p { margin-bottom: 16px; text-align: justify; }
hr { border: none; border-top: 2px solid #e2e8f0; margin: 40px 0; }
.footer { text-align: center; color: #94a3b8; font-size: 12px; margin-top: 60px; }
@media print { body { margin: 20mm; } }
</style>
</head>
<body>
<h1>${data.title}</h1>
<div class="subtitle">MavzuAI tomonidan yaratildi · ${new Date().toLocaleDateString('uz-UZ')}</div>
<hr>
${sections.map(s => `<h2>${s.heading}</h2><p>${s.content}</p>`).join('\n')}
<div class="footer">© MavzuAI · mavzuai.uz</div>
</body>
</html>`;
}

function generatePDFContent(data) {
  const sections = data.sections || [];
  return `<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>${data.title}</title>
<style>
body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 48px; color: #0f172a; line-height: 1.7; }
.cover { text-align: center; padding: 60px 40px; background: linear-gradient(135deg, #1e1b4b, #312e81); color: white; margin: -48px -48px 48px; border-radius: 0 0 20px 20px; }
h1 { font-size: 32px; font-weight: 800; margin-bottom: 12px; }
.sub { color: rgba(255,255,255,0.7); font-size: 16px; }
.badge { display: inline-block; background: rgba(139,92,246,0.3); border: 1px solid rgba(139,92,246,0.5); border-radius: 50px; padding: 6px 20px; color: #a78bfa; font-size: 13px; margin-bottom: 20px; }
h2 { font-size: 20px; color: #312e81; margin: 40px 0 14px; padding-bottom: 8px; border-bottom: 2px solid #e2e8f0; }
p { margin-bottom: 16px; text-align: justify; color: #374151; }
.conclusion { background: #f8f5ff; border-left: 4px solid #8b5cf6; padding: 20px 24px; border-radius: 0 12px 12px 0; margin-top: 40px; color: #4c1d95; }
.footer { text-align: center; color: #94a3b8; font-size: 12px; margin-top: 60px; border-top: 1px solid #e2e8f0; padding-top: 24px; }
@media print { .cover { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style>
</head>
<body>
<div class="cover">
  <div class="badge">MavzuAI Hisobot</div>
  <h1>${data.title}</h1>
  <p class="sub">${data.subtitle || new Date().toLocaleDateString('uz-UZ')}</p>
</div>
${sections.map(s => `<h2>${s.heading}</h2><p>${s.content}</p>`).join('\n')}
${data.conclusion ? `<div class="conclusion"><strong>Xulosa:</strong> ${data.conclusion}</div>` : ''}
<div class="footer">© MavzuAI · Barcha huquqlar himoyalangan · ${new Date().getFullYear()}</div>
</body>
</html>`;
}

function generateTXTContent(data) {
  return `${data.title}
${'='.repeat(data.title.length)}
MavzuAI tomonidan yaratildi — ${new Date().toLocaleDateString('uz-UZ')}

${data.content || ''}

---
© MavzuAI — mavzuai.uz`;
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function PaymentPage() {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [phone, setPhone] = useState('');
  const [stage, setStage] = useState('payment'); // payment | processing | done
  const [loadingStep, setLoadingStep] = useState(0);
  const [generatedData, setGeneratedData] = useState(null);
  const [form, setForm] = useState(null);

  useEffect(() => {
    const saved = sessionStorage.getItem('generateForm');
    if (!saved) { navigate('/generate'); return; }
    setForm(JSON.parse(saved));
  }, []);

  const handlePay = async () => {
    if (!selectedMethod) { toast.error("To'lov usulini tanlang!"); return; }
    if (!phone || phone.replace(/\D/g, '').length < 9) { toast.error("Telefon raqamni to'g'ri kiriting!"); return; }

    setStage('processing');
    setLoadingStep(0);

    // Simulate loading steps
    for (let i = 0; i < STEPS_LOADING.length - 1; i++) {
      await new Promise(r => setTimeout(r, 1200));
      setLoadingStep(i + 1);
    }

    try {
      const data = await callClaudeAPI(form);
      setGeneratedData(data);
      setLoadingStep(STEPS_LOADING.length - 1);
      await new Promise(r => setTimeout(r, 500));
      setStage('done');
      // Save to history
      const history = JSON.parse(localStorage.getItem('mavzuai-history') || '[]');
      history.unshift({
        id: Date.now(),
        topic: form.topic,
        format: form.format,
        language: form.language,
        date: new Date().toISOString(),
        status: 'completed',
      });
      localStorage.setItem('mavzuai-history', JSON.stringify(history.slice(0, 50)));
    } catch (err) {
      toast.error("Xatolik yuz berdi. Qayta urinib ko'ring.");
      setStage('payment');
    }
  };

  const handleDownload = () => {
    if (!generatedData || !form) return;
    let content, filename, mimeType;

    switch (form.format) {
      case 'pptx':
        content = generatePPTXContent(generatedData, form);
        filename = `${form.topic.slice(0, 30)}_prezentatsiya.html`;
        mimeType = 'text/html';
        break;
      case 'docx':
        content = generateDOCXContent(generatedData);
        filename = `${form.topic.slice(0, 30)}_hujjat.html`;
        mimeType = 'text/html';
        break;
      case 'pdf':
        content = generatePDFContent(generatedData);
        filename = `${form.topic.slice(0, 30)}_hisobot.html`;
        mimeType = 'text/html';
        break;
      case 'txt':
      default:
        content = generateTXTContent(generatedData);
        filename = `${form.topic.slice(0, 30)}_matn.txt`;
        mimeType = 'text/plain';
        break;
    }

    downloadFile(content, filename, mimeType);
    toast.success("Fayl yuklab olindi! ✅");
  };

  // PROCESSING SCREEN
  if (stage === 'processing') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', paddingTop: '72px' }}>
        <div style={{ textAlign: 'center', maxWidth: '480px' }}>
          <div style={{
            width: '100px', height: '100px', borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.1))',
            border: '2px solid rgba(139,92,246,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 32px',
            animation: 'pulse-glow 1.5s ease-in-out infinite',
          }}>
            <Sparkles size={40} color="#a78bfa" style={{ animation: 'spin-slow 3s linear infinite' }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '32px', marginBottom: '12px' }}>
            AI ishlayapti...
          </h2>
          <p style={{ color: '#64748b', marginBottom: '40px' }}>{STEPS_LOADING[loadingStep]}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {STEPS_LOADING.map((step, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px 20px', borderRadius: '10px',
                background: i <= loadingStep ? 'rgba(139,92,246,0.1)' : 'rgba(15,15,26,0.5)',
                border: `1px solid ${i <= loadingStep ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.08)'}`,
                transition: 'all 0.4s ease',
              }}>
                {i < loadingStep ? (
                  <CheckCircle2 size={18} color="#22c55e" />
                ) : i === loadingStep ? (
                  <Loader2 size={18} color="#a78bfa" style={{ animation: 'spin-slow 1s linear infinite' }} />
                ) : (
                  <div style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid #334155' }} />
                )}
                <span style={{ fontSize: '14px', color: i <= loadingStep ? '#f1f5f9' : '#475569', fontWeight: i === loadingStep ? 600 : 400 }}>
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // DONE SCREEN
  if (stage === 'done') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', paddingTop: '72px' }}>
        <div style={{ textAlign: 'center', maxWidth: '520px' }}>
          <div style={{
            width: '100px', height: '100px', borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(34,197,94,0.2), rgba(34,197,94,0.05))',
            border: '2px solid rgba(34,197,94,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 32px',
          }}>
            <CheckCircle2 size={48} color="#22c55e" />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '36px', marginBottom: '12px' }}>
            Tayyor! 🎉
          </h2>
          <p style={{ color: '#64748b', marginBottom: '16px', fontSize: '16px' }}>
            <strong style={{ color: '#a78bfa' }}>{generatedData?.title}</strong> muvaffaqiyatli yaratildi
          </p>
          <p style={{ color: '#475569', marginBottom: '40px', fontSize: '14px' }}>
            Mavzu: {form?.topic}
          </p>

          <div className="glass" style={{ borderRadius: '20px', padding: '28px', marginBottom: '24px', textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: '12px', flexDirection: 'column' }}>
              {(generatedData?.slides || generatedData?.sections || []).slice(0, 4).map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <span style={{ color: '#a78bfa', fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                  <span style={{ color: '#94a3b8', fontSize: '14px' }}>{item.title || item.heading}</span>
                </div>
              ))}
              {(generatedData?.slides || generatedData?.sections || []).length > 4 && (
                <div style={{ color: '#475569', fontSize: '13px', paddingLeft: '22px' }}>
                  + {(generatedData?.slides || generatedData?.sections || []).length - 4} ta ko'proq...
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleDownload}
            className="btn-primary"
            style={{ width: '100%', padding: '18px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '12px' }}
          >
            <Download size={20} /> Yuklab olish
          </button>
          <button
            onClick={() => navigate('/generate')}
            className="btn-secondary"
            style={{ width: '100%', padding: '16px', fontSize: '15px' }}
          >
            Yangi material yaratish
          </button>
        </div>
      </div>
    );
  }

  // PAYMENT SCREEN
  return (
    <div style={{ minHeight: '100vh', paddingTop: '72px', position: 'relative' }}>
      <div style={{ maxWidth: '580px', margin: '0 auto', padding: '48px 24px', position: 'relative', zIndex: 1 }}>
        <button
          onClick={() => navigate('/generate')}
          style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontSize: '14px' }}
        >
          <ArrowLeft size={16} /> Orqaga
        </button>

        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '38px', fontWeight: 700, marginBottom: '8px' }}>To'lov</h1>
        <p style={{ color: '#64748b', marginBottom: '36px' }}>Xizmat uchun to'lovni amalga oshiring</p>

        {/* Order summary */}
        {form && (
          <div className="glass" style={{ borderRadius: '16px', padding: '20px 24px', marginBottom: '24px' }}>
            <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px', fontWeight: 600, letterSpacing: '1px' }}>BUYURTMA</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, marginBottom: '4px' }}>{form.topic.slice(0, 50)}{form.topic.length > 50 ? '...' : ''}</div>
                <div style={{ color: '#64748b', fontSize: '13px' }}>
                  {form.format.toUpperCase()} · {form.language.toUpperCase()} · {form.slideCount} sahifa
                </div>
              </div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: '#a78bfa' }}>7 000 so'm</div>
            </div>
          </div>
        )}

        {/* Payment methods */}
        <div className="glass" style={{ borderRadius: '20px', padding: '28px', marginBottom: '20px' }}>
          <label style={{ fontWeight: 700, fontSize: '15px', marginBottom: '16px', display: 'block' }}>
            To'lov usulini tanlang
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {PAYMENT_METHODS.map(m => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMethod(m.id)}
                style={{
                  padding: '16px 20px',
                  borderRadius: '14px',
                  border: selectedMethod === m.id ? `2px solid ${m.color}` : '1px solid rgba(139,92,246,0.15)',
                  background: selectedMethod === m.id ? `${m.color}12` : 'rgba(15,15,26,0.5)',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '16px',
                  textAlign: 'left', transition: 'all 0.2s',
                }}
              >
                <span style={{ fontSize: '28px' }}>{m.logo}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '15px', color: selectedMethod === m.id ? m.color : '#f1f5f9' }}>{m.name}</div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>{m.desc}</div>
                </div>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  border: `2px solid ${selectedMethod === m.id ? m.color : '#334155'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {selectedMethod === m.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: m.color }} />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Phone number */}
        <div className="glass" style={{ borderRadius: '20px', padding: '28px', marginBottom: '24px' }}>
          <label style={{ fontWeight: 700, fontSize: '15px', marginBottom: '14px', display: 'block' }}>
            Telefon raqam
          </label>
          <input
            className="input-field"
            type="tel"
            placeholder="+998 90 123 45 67"
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />
          <p style={{ fontSize: '12px', color: '#475569', marginTop: '8px' }}>
            To'lov tasdig'i ushbu raqamga yuboriladi
          </p>
        </div>

        {/* Security badges */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', justifyContent: 'center' }}>
          {[
            { icon: <ShieldCheck size={14} />, text: "Xavfsiz to'lov" },
            { icon: <Clock size={14} />, text: "1 daqiqada tayyor" },
            { icon: <CheckCircle2 size={14} />, text: "Kafolat beriladi" },
          ].map((b, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', fontSize: '12px' }}>
              {b.icon} {b.text}
            </div>
          ))}
        </div>

        <button
          onClick={handlePay}
          className="btn-primary"
          style={{ width: '100%', padding: '18px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
        >
          <CreditCard size={18} /> To'lash — 7 000 so'm
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px', padding: '14px', borderRadius: '12px', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <AlertCircle size={16} color="#f59e0b" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '13px', color: '#92400e' }}>
            Demo rejimda to'lov simulyatsiya qilinadi. Haqiqiy integratsiya uchun Click/Payme API kalitlari kerak.
          </span>
        </div>
      </div>
    </div>
  );
}
