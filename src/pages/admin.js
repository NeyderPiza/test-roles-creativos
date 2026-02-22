import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { roles } from '../data/preguntas';

const ROLE_COLORS = {
  A: '#6366f1',
  B: '#a855f7',
  C: '#10b981',
  D: '#f59e0b',
};

export default function AdminPage() {
  const router = useRouter();
  const [resultados, setResultados] = useState([]);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState('tabla');

  useEffect(() => {
    const auth = sessionStorage.getItem('adminAuth');
    if (!auth) {
      router.push('/');
      return;
    }
    setAuthChecked(true);
    loadResultados();
  }, []);

  const loadResultados = () => {
    try {
      const data = JSON.parse(localStorage.getItem('resultados') || '[]');
      setResultados(data);
    } catch(e) {
      setResultados([]);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth');
    router.push('/');
  };

  const handleExportCSV = () => {
    const headers = ['Nombre', 'Código', 'Rol', 'Fecha', 'Pts Clarificador (A)', 'Pts Ideador (B)', 'Pts Desarrollador (C)', 'Pts Implementador (D)'];
    const rows = resultados.map(r => [
      r.nombre, r.codigo, roles[r.rol].nombre, r.fecha,
      r.puntos?.A || 0, r.puntos?.B || 0, r.puntos?.C || 0, r.puntos?.D || 0
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url;
    a.download = `resultados_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Stats
  const conteoRoles = { A: 0, B: 0, C: 0, D: 0 };
  resultados.forEach(r => { if (r.rol) conteoRoles[r.rol]++; });

  const pieData = Object.entries(conteoRoles).map(([letra, count]) => ({
    name: roles[letra].nombre, value: count, color: ROLE_COLORS[letra], emoji: roles[letra].emoji
  })).filter(d => d.value > 0);

  const barData = Object.entries(conteoRoles).map(([letra, count]) => ({
    name: roles[letra].nombre, cantidad: count, color: ROLE_COLORS[letra]
  }));

  if (!authChecked) return null;

  return (
    <>
      <Head><title>Panel de Administración - Test de Roles Creativos</title></Head>
      <div style={{ minHeight: '100vh', background: '#f0f4ff' }}>

        {/* Header */}
        <div style={{
          background: 'white', borderBottom: '1px solid #e5e7f0', padding: '16px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px'
        }}>
          <div>
            <h1 style={{ fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '20px', margin: 0 }}>
              Panel de Administración
            </h1>
            <p style={{ color: '#6b7280', fontSize: '13px', margin: '2px 0 0' }}>Test de Roles Creativos</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '14px' }} onClick={loadResultados}>
              🔄 Actualizar
            </button>
            <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '14px' }} onClick={handleExportCSV}>
              ⬇ Exportar CSV
            </button>
            <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '14px' }} onClick={handleLogout}>
              ↩ Salir
            </button>
          </div>
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>

          {/* Stats Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '32px' }}>
            <div className="card" style={{ textAlign: 'center', padding: '20px' }}>
              <div style={{ fontSize: '32px', marginBottom: '4px' }}>👥</div>
              <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: '800', fontSize: '36px', color: '#1e2140' }}>{resultados.length}</div>
              <div style={{ color: '#6b7280', fontSize: '13px', fontWeight: '500' }}>Total Tests</div>
            </div>
            {Object.entries(conteoRoles).map(([letra, count]) => (
              <div key={letra} className="card" style={{ textAlign: 'center', padding: '20px', borderTop: `3px solid ${ROLE_COLORS[letra]}` }}>
                <div style={{ fontSize: '28px', marginBottom: '4px' }}>{roles[letra].emoji}</div>
                <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: '800', fontSize: '36px', color: ROLE_COLORS[letra] }}>{count}</div>
                <div style={{ color: '#6b7280', fontSize: '13px', fontWeight: '500' }}>{roles[letra].nombre}s</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
            {[{ id: 'tabla', label: '📊 Tabla de Resultados' }, { id: 'grafico', label: '📈 Distribución Global' }].map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                style={{
                  padding: '10px 20px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                  fontFamily: 'Sora, sans-serif', fontWeight: '600', fontSize: '14px',
                  background: activeTab === t.id ? '#4f6ef7' : 'white',
                  color: activeTab === t.id ? 'white' : '#6b7280',
                  boxShadow: activeTab === t.id ? '0 4px 12px rgba(79,110,247,0.3)' : 'none',
                  transition: 'all 0.2s ease'
                }}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Tabla */}
          {activeTab === 'tabla' && (
            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid #e5e7f0' }}>
                <h2 style={{ fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '18px', margin: 0 }}>
                  Resultados de los Participantes
                </h2>
              </div>
              {resultados.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>
                  <div style={{ fontSize: '48px', marginBottom: '12px' }}>📭</div>
                  <p style={{ fontFamily: 'Sora, sans-serif', fontWeight: '600' }}>No hay resultados aún</p>
                  <p style={{ fontSize: '14px' }}>Los participantes que completen el test aparecerán aquí.</p>
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                    <thead>
                      <tr style={{ background: '#f9fafb' }}>
                        {['Nombre', 'Código', 'Rol Resultante', 'Fecha', 'Puntajes'].map(h => (
                          <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontFamily: 'Sora, sans-serif', fontWeight: '600', fontSize: '13px', color: '#6b7280', whiteSpace: 'nowrap' }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {resultados.map((r, i) => (
                        <tr key={i} style={{ borderTop: '1px solid #f3f4f6' }}>
                          <td style={{ padding: '14px 20px', fontWeight: '600' }}>{r.nombre}</td>
                          <td style={{ padding: '14px 20px', color: '#6b7280', fontFamily: 'monospace' }}>{r.codigo}</td>
                          <td style={{ padding: '14px 20px' }}>
                            <span style={{
                              background: ROLE_COLORS[r.rol] + '20', color: ROLE_COLORS[r.rol],
                              padding: '4px 12px', borderRadius: '99px', fontWeight: '600', fontSize: '13px',
                              display: 'inline-flex', alignItems: 'center', gap: '4px'
                            }}>
                              {roles[r.rol]?.emoji} {roles[r.rol]?.nombre}
                            </span>
                          </td>
                          <td style={{ padding: '14px 20px', color: '#6b7280', fontSize: '13px' }}>{r.fecha}</td>
                          <td style={{ padding: '14px 20px' }}>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                              {r.puntos && Object.entries(r.puntos).map(([l, p]) => (
                                <span key={l} style={{ color: ROLE_COLORS[l], fontWeight: '700', fontSize: '13px' }}>
                                  {l === 'A' ? 'C' : l === 'B' ? 'I' : l === 'C' ? 'D' : 'Im'}:{p}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Gráfico */}
          {activeTab === 'grafico' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
              <div className="card">
                <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '16px', marginBottom: '24px' }}>
                  Distribución de Roles
                </h3>
                {pieData.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>Sin datos aún</div>
                ) : (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>

              <div className="card">
                <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '16px', marginBottom: '24px' }}>
                  Cantidad por Rol
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="cantidad" radius={[6, 6, 0, 0]}>
                      {barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
