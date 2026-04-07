import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar      from '../../components/common/Sidebar';
import ComposeForm  from '../../components/admin/ComposeForm';
import noticeService from '../../services/noticeService';
import toast        from 'react-hot-toast';

const ComposeNoticePage = () => {
  const navigate            = useNavigate();
  const [loading, setLoading] = useState(false);

  // ─── Handle form submit: call service, navigate on success ──
  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await noticeService.createNotice(formData);
      toast.success(formData.scheduledAt ? 'Notice scheduled!' : 'Notice sent successfully!');
      navigate('/admin/notices');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send notice');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">

        <div className="topbar">
          <h1>Compose Notice</h1>
          <button className="btn" onClick={() => navigate(-1)}>← Back</button>
        </div>

        <div className="page">
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <ComposeForm onSubmit={handleSubmit} loading={loading} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ComposeNoticePage;
