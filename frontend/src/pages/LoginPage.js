import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import toast from 'react-hot-toast';
import authBg from '../assets/auth_bg.png';

const LoginPage = () => {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={{ 
      display: 'grid', gridTemplateColumns: 'minmax(400px, 45%) 1fr', minHeight: '100vh', padding: 0, background: 'var(--bg-darker)' 
    }}>
      
      {/* Left Column: Form */}
      <div style={{ 
        display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 60px', 
        background: 'var(--bg-darker)', position: 'relative', zIndex: 10 
      }}>
        <div style={{ maxWidth: 400, width: '100%', margin: '0 auto' }}>
          <div className="auth-logo" style={{ textAlign: 'left', marginBottom: 40 }}>
            <h1 style={{ fontSize: 24, marginBottom: 8, background: 'linear-gradient(to right, #fff, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              NoticeHub
            </h1>
            <p style={{ color: 'var(--text-hint)', fontSize: 14 }}>The professional campus broadcast gateway.</p>
          </div>

          <div className="card" style={{ padding: 40, background: 'var(--glass)', border: '1px solid var(--glass-border)' }}>
            <h2 style={{ fontSize: 24, marginBottom: 10 }}>Sign In</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 30 }}>Access your updates and campus notifications.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Institutional Email</label>
                <input
                  className="form-input"
                  type="email"
                  placeholder="name@university.edu"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label className="form-label">Password</label>
                </div>
                <input
                  className="form-input"
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required
                />
              </div>

              <button
                type="submit" className="btn btn-primary" disabled={loading}
                style={{ width: '100%', padding: '12px', fontSize: 15, borderRadius: 'var(--radius-md)' }}
              >
                {loading ? <span className="spinner" /> : 'Log into Dashboard'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: 30 }}>
              <p style={{ fontSize: 13, color: 'var(--text-hint)' }}>
                Don't have an account yet?{' '}
                <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                  Join your campus
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Visual Side */}
      <div style={{ 
        position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `url(${authBg})`, backgroundSize: 'cover', backgroundPosition: 'center'
      }}>
        {/* Decorative Overlay */}
        <div style={{ 
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
          background: 'linear-gradient(to right, var(--bg-darker), transparent)' 
        }} />
        
        <div style={{ position: 'relative', zIndex: 5, padding: 60, maxWidth: 600, textAlign: 'center' }}>
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', 
            padding: 40, borderRadius: 24, border: '1px solid rgba(255, 255, 255, 0.1)' 
          }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 20, lineHeight: 1.2 }}>
              Connecting the Entire Campus in Real-Time.
            </h2>
            <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
              Deliver critical notices across Email, WhatsApp, and Portal with a single click.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;