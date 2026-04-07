import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import axiosInstance from '../utils/axiosInstance';
import groupService from '../services/groupService';
import toast from 'react-hot-toast';
import authBg from '../assets/auth_bg.png';

const DEPARTMENTS = [
  'MScIT', 'MCA', 'BScIT', 'BCA', 'MBA', 'BCom', 'BA', 'BSc',
  'Computer Engineering', 'Information Technology', 'Other'
];
const SEMESTERS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

const RegisterPage = () => {
  const { loginWithToken } = useAuth();
  const navigate            = useNavigate();
  const [step, setStep]     = useState(1);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPass: '',
    role: 'student', department: '', semester: '', rollNo: '',
    selectedGroups: [],
  });

  useEffect(() => {
    groupService.getPublicGroups().then(setGroups).catch(() => {});
  }, []);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const toggleGroup = (id) => {
    setForm(f => ({
      ...f,
      selectedGroups: f.selectedGroups.includes(id)
        ? f.selectedGroups.filter(g => g !== id)
        : [...f.selectedGroups, id]
    }));
  };

  const validateStep1 = () => {
    if (!form.name.trim())  { toast.error('Name is required'); return false; }
    
    // Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) { toast.error('Email is required'); return false; }
    if (!emailRegex.test(form.email)) { toast.error('Please enter a valid email address'); return false; }

    if (!form.phone.trim()) { toast.error('Phone number is required'); return false; }
    if (form.phone.length !== 10) { toast.error('Phone number must be exactly 10 digits'); return false; }

    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return false; }
    if (form.password !== form.confirmPass) { toast.error('Passwords do not match'); return false; }
    return true;
  };

  const validateStep2 = () => {
    if (!form.department) { toast.error('Please select your department'); return false; }
    if (form.role === 'student' && !form.semester) { toast.error('Please select your semester'); return false; }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    if (step === 2 && validateStep2()) setStep(3);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        name:       form.name,
        email:      form.email,
        phone:      form.phone.startsWith('+') ? form.phone : `+91${form.phone}`,
        password:   form.password,
        role:       form.role,
        department: form.department,
        semester:   form.role === 'student' ? form.semester : '',
        rollNo:     form.rollNo,
        groups:     form.selectedGroups,
      };

      const { data } = await axiosInstance.post('/auth/register', payload);

      if (form.selectedGroups.length > 0) {
        await Promise.all(
          form.selectedGroups.map(gId =>
            axiosInstance.patch(`/groups/${gId}/members`, {
              add: [data.user._id], remove: []
            }).catch(() => {})
          )
        );
      }

      loginWithToken(data.token, data.user);
      const destination = data.user.role === 'student' ? '/notices' : '/admin';
      toast.success(`Welcome, ${data.user.name}!`);
      navigate(destination, { replace: true });

    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const stepLabels = ['Account', 'Academic', 'Groups'];

  return (
    <div className="auth-page" style={{ 
      display: 'grid', gridTemplateColumns: '1fr minmax(450px, 500px)', minHeight: '100vh', padding: 0, background: 'var(--bg-darker)' 
    }}>
      
      {/* Left Column: Visual Side */}
      <div style={{ 
        position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `url(${authBg})`, backgroundSize: 'cover', backgroundPosition: 'center'
      }}>
        <div style={{ 
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
          background: 'linear-gradient(to left, var(--bg-darker), transparent)' 
        }} />
        
        <div style={{ position: 'relative', zIndex: 5, padding: 60, maxWidth: 600 }}>
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', 
            padding: 40, borderRadius: 24, border: '1px solid rgba(255, 255, 255, 0.1)' 
          }}>
            <h1 style={{ fontSize: 40, fontWeight: 800, color: '#fff', marginBottom: 20 }}>Join the Hub.</h1>
            <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
              Create your account to stay connected with campus updates, events, and important academic notices.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Form */}
      <div style={{ 
        display: 'flex', flexDirection: 'column', padding: '40px 60px', 
        background: 'var(--bg-darker)', overflowY: 'auto'
      }}>
        <div style={{ maxWidth: 450, width: '100%', margin: 'auto' }}>
          <div className="auth-logo" style={{ textAlign: 'left', marginBottom: 30 }}>
            <h2 style={{ fontSize: 24, background: 'linear-gradient(to right, #fff, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              NoticeHub
            </h2>
          </div>

          <div className="card" style={{ padding: 40, background: 'var(--glass)', border: '1px solid var(--glass-border)' }}>
            {/* Step indicator */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32 }}>
              {[1, 2, 3].map((s, i) => (
                <React.Fragment key={s}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: '50%',
                      background: step >= s ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                      border: `2px solid ${step >= s ? 'var(--primary)' : 'var(--glass-border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', fontSize: 12, fontWeight: 700
                    }}>{s}</div>
                    <span style={{ fontSize: 10, color: step === s ? '#fff' : 'var(--text-hint)', marginTop: 6, textTransform: 'uppercase', fontWeight: 600 }}>
                      {stepLabels[i]}
                    </span>
                  </div>
                  {i < 2 && (
                    <div style={{
                      flex: 1, height: 2, marginBottom: 16,
                      background: step > s ? 'var(--primary)' : 'var(--glass-border)'
                    }} />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Step 1: Account details */}
            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label className="form-label">Role</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {['student', 'staff'].map(r => (
                      <button key={r} type="button" onClick={() => set('role', r)} style={{
                        flex: 1, padding: '10px 0', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                        border: `1.5px solid ${form.role === r ? 'var(--primary)' : 'var(--glass-border)'}`,
                        background: form.role === r ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.03)',
                        color: form.role === r ? 'var(--primary)' : 'var(--text-muted)',
                        fontWeight: 600, fontSize: 13, transition: 'all 0.2s'
                      }}>
                        {r === 'student' ? '🎓 Student' : '👨‍🏫 Staff'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" placeholder="Rahul Patil" value={form.name} onChange={e => set('name', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className="form-input" type="email" placeholder="rahul@inst.edu" value={form.email} onChange={e => set('email', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">WhatsApp Number</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ padding: '9px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', fontSize: 13, color: 'var(--text-hint)' }}>+91</div>
                    <input className="form-input" placeholder="9876543210" value={form.phone} onChange={e => set('phone', e.target.value.replace(/\D/g, ''))} style={{ flex: 1 }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => set('password', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Confirm</label>
                    <input className="form-input" type="password" placeholder="••••••••" value={form.confirmPass} onChange={e => set('confirmPass', e.target.value)} />
                  </div>
                </div>
                <button className="btn btn-primary" onClick={handleNext} style={{ width: '100%', padding: 12, marginTop: 10 }}>
                  Next Phase: Academic Info →
                </button>
              </div>
            )}

            {/* Step 2: Academic info */}
            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Select Department</label>
                  <select className="form-input" value={form.department} onChange={e => set('department', e.target.value)} style={{ appearance: 'none' }}>
                    <option value="">Choose department...</option>
                    {DEPARTMENTS.map(d => <option key={d} value={d} style={{ background: 'var(--bg-dark)' }}>{d}</option>)}
                  </select>
                </div>
                {form.role === 'student' && (
                  <>
                    <div className="form-group">
                      <label className="form-label">Current Semester</label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                        {SEMESTERS.map(s => (
                          <button key={s} type="button" onClick={() => set('semester', s)} style={{
                            padding: '8px 0', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                            border: `1.5px solid ${form.semester === s ? 'var(--primary)' : 'var(--glass-border)'}`,
                            background: form.semester === s ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.03)',
                            color: form.semester === s ? 'var(--primary)' : 'var(--text-muted)',
                            fontWeight: 600, fontSize: 13
                          }}>Sem {s}</button>
                        ))}
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Roll Number (Optional)</label>
                      <input className="form-input" placeholder="e.g. 2024MS01" value={form.rollNo} onChange={e => set('rollNo', e.target.value)} />
                    </div>
                  </>
                )}
                {form.role === 'staff' && (
                  <div style={{ padding: 20, background: 'rgba(99,102,241,0.05)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.2)' }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ fontSize: 24 }}>🎓</span>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>Academic Profile</div>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      As a staff member, your department helps us route relevant internal notices and provides administrative context for your messages.
                    </p>
                  </div>
                )}
                <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
                  <button className="btn" onClick={() => setStep(1)} style={{ flex: 1, padding: 12 }}>Back</button>
                  <button className="btn btn-primary" onClick={handleNext} style={{ flex: 2, padding: 12 }}>Next: Groups →</button>
                </div>
              </div>
            )}

            {/* Step 3: Groups */}
            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Join public groups to receive targeted notifications.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 300, overflowY: 'auto', paddingRight: 4 }}>
                  {groups.length === 0 ? (
                    <div style={{ padding: 30, textAlign: 'center', opacity: 0.5, border: '1px dashed var(--glass-border)', borderRadius: 16 }}>
                      No groups available.
                    </div>
                  ) : (
                    groups.map(g => (
                      <div key={g._id} onClick={() => toggleGroup(g._id)} style={{
                        display: 'flex', alignItems: 'center', gap: 12, padding: '14px',
                        borderRadius: 16, cursor: 'pointer', transition: 'all 0.2s',
                        border: `1.5px solid ${form.selectedGroups.includes(g._id) ? 'var(--primary)' : 'var(--glass-border)'}`,
                        background: form.selectedGroups.includes(g._id) ? 'rgba(99,102,241,0.05)' : 'rgba(255,255,255,0.02)',
                      }}>
                        <div style={{
                          width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                          border: `2px solid ${form.selectedGroups.includes(g._id) ? 'var(--primary)' : 'var(--glass-border)'}`,
                          background: form.selectedGroups.includes(g._id) ? 'var(--primary)' : 'transparent',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          {form.selectedGroups.includes(g._id) && <span style={{ color: 'white', fontSize: 12 }}>✓</span>}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 600 }}>{g.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-hint)' }}>{g.members?.length || 0} active members</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
                  <button className="btn" onClick={() => setStep(2)} style={{ flex: 1, padding: 12 }}>Back</button>
                  <button className="btn btn-primary" onClick={handleSubmit} disabled={loading} style={{ flex: 2, padding: 12 }}>
                    {loading ? <span className="spinner" /> : 'Complete Registration'}
                  </button>
                </div>
              </div>
            )}
          </div>

          <p style={{ textAlign: 'center', marginTop: 30, fontSize: 14, color: 'var(--text-hint)' }}>
            Already part of the campus?{' '}
            <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
 
