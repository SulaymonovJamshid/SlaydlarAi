// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: '0 24px',
      height: '72px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: scrolled ? 'rgba(6,6,15,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(139,92,246,0.1)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      {/* Logo */}
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 38,
          height: 38,
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(139,92,246,0.4)',
        }}>
          <Sparkles size={20} color="white" />
        </div>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '22px',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #a78bfa, #f9a8d4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          MavzuAI
        </span>
      </Link>

      {/* Desktop Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {user ? (
          <>
            <span style={{ color: '#94a3b8', fontSize: '14px', marginRight: '8px' }}>
              Balans: <strong style={{ color: '#a78bfa' }}>{user.balance?.toLocaleString()} so'm</strong>
            </span>
            <Link to="/dashboard">
              <button className="btn-secondary" style={{ padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px' }}>
                <LayoutDashboard size={16} /> Dashboard
              </button>
            </Link>
            <Link to="/generate">
              <button className="btn-primary" style={{ padding: '10px 18px', fontSize: '14px' }}>
                Yaratish
              </button>
            </Link>
            <button
              onClick={handleLogout}
              style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '10px', borderRadius: '8px', display: 'flex' }}
            >
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <>
            <Link to="/auth">
              <button className="btn-secondary" style={{ padding: '10px 22px', fontSize: '14px' }}>Kirish</button>
            </Link>
            <Link to="/auth?tab=register">
              <button className="btn-primary" style={{ padding: '10px 22px', fontSize: '14px' }}>Ro'yxatdan o'tish</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
