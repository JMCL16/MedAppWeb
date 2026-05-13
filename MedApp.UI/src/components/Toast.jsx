import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

/**
 * Toast notification component
 * Props:
 *  - message: string
 *  - type: 'success' | 'error'
 *  - onClose: fn
 *  - duration: ms (default 4000)
 */
const Toast = ({ message, type = 'success', onClose, duration = 4000 }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger enter animation
    const show = setTimeout(() => setVisible(true), 10);
    // Auto-close
    const hide = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 350); // wait for exit animation
    }, duration);

    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  const isSuccess = type === 'success';

  return (
    <div
      style={{
        position: 'fixed',
        top: '1.5rem',
        right: '1.5rem',
        zIndex: 9999,
        transform: visible ? 'translateY(0)' : 'translateY(-20px)',
        opacity: visible ? 1 : 0,
        transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        minWidth: '320px',
        maxWidth: '460px',
      }}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: `1px solid ${isSuccess ? 'rgba(16,185,129,0.35)' : 'rgba(239,68,68,0.35)'}`,
          borderLeft: `4px solid ${isSuccess ? 'var(--success-color)' : '#ef4444'}`,
          borderRadius: '14px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          padding: '1rem 1.25rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.85rem',
        }}
      >
        {/* Icon */}
        <div style={{ flexShrink: 0, marginTop: '2px' }}>
          {isSuccess
            ? <CheckCircle size={22} color="var(--success-color)" />
            : <XCircle size={22} color="#ef4444" />}
        </div>

        {/* Text */}
        <div style={{ flex: 1 }}>
          <p style={{
            margin: 0,
            fontWeight: 600,
            fontSize: '0.95rem',
            color: isSuccess ? 'var(--success-color)' : '#ef4444'
          }}>
            {isSuccess ? 'Operación exitosa' : 'Ocurrió un problema'}
          </p>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            {message}
          </p>
        </div>

        {/* Close button */}
        <button
          onClick={() => { setVisible(false); setTimeout(onClose, 350); }}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px', color: 'var(--text-muted)', flexShrink: 0 }}
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
