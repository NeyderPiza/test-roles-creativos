import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Home() {
  const router = useRouter();
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');

  const ADMIN_PASSWORD = 'admin2025';

  const handleAdminLogin = () => {
    if (adminPass === ADMIN_PASSWORD) {
      sessionStorage.setItem('adminAuth', 'true');
      router.push('/admin');
    } else {
      setAdminError('Contraseña incorrecta. Intenta de nuevo.');
    }
  };

  return (
    <>
      <Head>
        <title>Test de Roles Creativos</title>
        <meta name="description" content="Identifica tu rol creativo predominante" />
      </Head>

      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e8ecff 0%, #f5f0ff 50%, #e8f4ff 100%)' }}>
        {/* Hero */}
        <div style={{ textAlign: 'center', padding: '80px 24px 48px' }}>
          {/* Role icons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '40px', flexWrap: 'wrap' }}>
            {[
              { emoji: '🧠', label: 'Clarificador', bg: '#eef0ff', color: '#6366f1' },
              { emoji: '💡', label: 'Ideador', bg: '#f5f0ff', color: '#a855f7' },
              { emoji: '⚙️', label: 'Desarrollador', bg: '#ecfdf5', color: '#10b981' },
              { emoji: '🚀', label: 'Implementador', bg: '#fffbeb', color: '#f59e0b' },
            ].map((r) => (
              <div key={r.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  background: r.bg, borderRadius: '16px', width: '72px', height: '72px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                }}>
                  {r.emoji}
                </div>
                <span style={{ fontSize: '13px', fontWeight: '600', color: r.color, fontFamily: 'Sora, sans-serif' }}>{r.label}</span>
              </div>
            ))}
          </div>

          <h1 style={{
            fontFamily: 'Sora, sans-serif', fontWeight: '800', fontSize: 'clamp(32px, 6vw, 64px)',
            background: 'linear-gradient(135deg, #1e2140 0%, #4f6ef7 50%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            marginBottom: '16px', lineHeight: 1.1
          }}>
            Test de Roles Creativos
          </h1>
          <p style={{ color: '#6b7280', fontSize: '18px', maxWidth: '520px', margin: '0 auto 56px', lineHeight: 1.6 }}>
            Identifica tu estilo único de pensamiento creativo y descubre cómo contribuyes mejor a la resolución de problemas
          </p>

          {/* Cards */}
          <div style={{
            display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap',
            maxWidth: '900px', margin: '0 auto', padding: '0 16px'
          }}>
            {/* User Card */}
            <div className="card" style={{ flex: '1', minWidth: '280px', maxWidth: '380px', textAlign: 'center' }}>
              <div style={{
                width: '72px', height: '72px', borderRadius: '20px',
                background: 'linear-gradient(135deg, #4f6ef7, #818cf8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '32px', margin: '0 auto 20px'
              }}>👤</div>
              <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '22px', marginBottom: '12px' }}>
                Realizar Test
              </h2>
              <p style={{ color: '#6b7280', marginBottom: '28px', lineHeight: 1.6 }}>
                Responde 37 afirmaciones y descubre tu rol creativo predominante
              </p>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '16px' }}
                onClick={() => router.push('/test')}>
                Comenzar ahora →
              </button>
            </div>

            {/* Admin Card */}
            <div className="card" style={{ flex: '1', minWidth: '280px', maxWidth: '380px', textAlign: 'center' }}>
              <div style={{
                width: '72px', height: '72px', borderRadius: '20px',
                background: 'linear-gradient(135deg, #374151, #1f2937)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '32px', margin: '0 auto 20px'
              }}>🛡️</div>
              <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '22px', marginBottom: '12px' }}>
                Administrador
              </h2>
              <p style={{ color: '#6b7280', marginBottom: '28px', lineHeight: 1.6 }}>
                Accede al panel para ver resultados y estadísticas globales
              </p>
              <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center', fontSize: '16px' }}
                onClick={() => setShowAdminModal(true)}>
                Ingresar →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Modal */}
      {showAdminModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '16px'
        }}>
          <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
            <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '20px', marginBottom: '8px' }}>
              🛡️ Acceso Administrador
            </h2>
            <p style={{ color: '#6b7280', marginBottom: '24px', fontSize: '14px' }}>
              Ingresa la contraseña para acceder al panel de administración.
            </p>
            <input
              type="password"
              placeholder="Contraseña..."
              value={adminPass}
              onChange={(e) => { setAdminPass(e.target.value); setAdminError(''); }}
              onKeyDown={(e) => e.key === 'Enter' && handleAdminLogin()}
              style={{
                width: '100%', padding: '12px 16px', borderRadius: '10px',
                border: `2px solid ${adminError ? '#ef4444' : '#e5e7f0'}`,
                fontSize: '15px', marginBottom: '8px', outline: 'none', fontFamily: 'DM Sans, sans-serif'
              }}
            />
            {adminError && <p style={{ color: '#ef4444', fontSize: '13px', marginBottom: '16px' }}>{adminError}</p>}
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => { setShowAdminModal(false); setAdminPass(''); setAdminError(''); }}>
                Cancelar
              </button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}
                onClick={handleAdminLogin}>
                Ingresar
              </button>
            </div>
            <p style={{ color: '#9ca3af', fontSize: '12px', marginTop: '12px', textAlign: 'center' }}>
              Contraseña demo: <strong>admin2025</strong>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
