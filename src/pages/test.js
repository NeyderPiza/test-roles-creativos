import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { preguntas, roles } from '../data/preguntas';

export default function TestPage() {
  const router = useRouter();
  const [step, setStep] = useState('info'); // 'info' | 'test' | 'result'
  const [nombre, setNombre] = useState('');
  const [codigo, setCodigo] = useState('');
  const [infoError, setInfoError] = useState('');
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuestas, setRespuestas] = useState({});
  const [resultado, setResultado] = useState(null);

  const totalPreguntas = preguntas.length;
  const progreso = Math.round((preguntaActual / totalPreguntas) * 100);

  const handleInfoSubmit = () => {
    if (!nombre.trim()) { setInfoError('Por favor ingresa tu nombre.'); return; }
    if (!codigo.trim()) { setInfoError('Por favor ingresa tu código.'); return; }
    setInfoError('');
    setStep('test');
  };

  const handleRespuesta = (valor) => {
    setRespuestas(prev => ({ ...prev, [preguntaActual]: valor }));
  };

  const handleSiguiente = () => {
    if (respuestas[preguntaActual] === undefined) return;
    if (preguntaActual < totalPreguntas - 1) {
      setPreguntaActual(prev => prev + 1);
    } else {
      calcularResultado();
    }
  };

  const handleAnterior = () => {
    if (preguntaActual > 0) setPreguntaActual(prev => prev - 1);
  };

  const calcularResultado = () => {
    const puntos = { A: 0, B: 0, C: 0, D: 0 };
    preguntas.forEach((p, i) => {
      const val = respuestas[i] || 3;
      const score = p.inversa ? (6 - val) : val;
      puntos[p.letra] += score;
    });

    const maxLetra = Object.entries(puntos).reduce((a, b) => b[1] > a[1] ? b : a)[0];
    const res = { nombre, codigo, puntos, rol: maxLetra, fecha: new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }) };
    setResultado(res);

    // Save to localStorage
    try {
      const prev = JSON.parse(localStorage.getItem('resultados') || '[]');
      localStorage.setItem('resultados', JSON.stringify([...prev, res]));
    } catch(e) {}

    setStep('result');
  };

  const pregunta = preguntas[preguntaActual];
  const respuestaActual = respuestas[preguntaActual];

  return (
    <>
      <Head><title>Test de Roles Creativos</title></Head>
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e8ecff 0%, #f5f0ff 50%, #e8f4ff 100%)', padding: '24px 16px' }}>

        {/* Info Step */}
        {step === 'info' && (
          <div style={{ maxWidth: '500px', margin: '60px auto' }}>
            <button onClick={() => router.push('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', fontSize: '14px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              ← Volver al inicio
            </button>
            <div className="card">
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>✏️</div>
                <h1 style={{ fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '24px', marginBottom: '8px' }}>Antes de comenzar</h1>
                <p style={{ color: '#6b7280', fontSize: '15px' }}>Ingresa tus datos para registrar tu resultado.</p>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontWeight: '600', fontSize: '14px', marginBottom: '8px', fontFamily: 'Sora, sans-serif' }}>Nombre completo</label>
                <input
                  type="text" placeholder="Tu nombre..." value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '2px solid #e5e7f0', fontSize: '15px', outline: 'none', fontFamily: 'DM Sans, sans-serif' }}
                />
              </div>
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontWeight: '600', fontSize: '14px', marginBottom: '8px', fontFamily: 'Sora, sans-serif' }}>Código de estudiante</label>
                <input
                  type="text" placeholder="Tu código..." value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleInfoSubmit()}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '2px solid #e5e7f0', fontSize: '15px', outline: 'none', fontFamily: 'DM Sans, sans-serif' }}
                />
              </div>
              {infoError && <p style={{ color: '#ef4444', fontSize: '13px', marginBottom: '16px' }}>{infoError}</p>}
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '16px' }} onClick={handleInfoSubmit}>
                Comenzar Test →
              </button>
            </div>
          </div>
        )}

        {/* Test Step */}
        {step === 'test' && (
          <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            {/* Progress */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: '600', fontSize: '14px', color: '#4f6ef7' }}>
                  Pregunta {preguntaActual + 1} de {totalPreguntas}
                </span>
                <span style={{ fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '14px', color: '#4f6ef7' }}>{progreso}%</span>
              </div>
              <div style={{ background: '#e5e7f0', borderRadius: '99px', height: '8px', overflow: 'hidden' }}>
                <div style={{
                  background: 'linear-gradient(90deg, #4f6ef7, #a78bfa)',
                  width: `${progreso}%`, height: '100%', borderRadius: '99px',
                  transition: 'width 0.4s ease'
                }} />
              </div>
              {/* Dot indicators */}
              <div style={{ display: 'flex', gap: '4px', marginTop: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                {preguntas.map((_, i) => (
                  <div key={i} style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: i < preguntaActual ? '#4f6ef7' : i === preguntaActual ? '#a78bfa' : '#e5e7f0',
                    transition: 'background 0.3s ease'
                  }} />
                ))}
              </div>
            </div>

            {/* Question Card */}
            <div className="card" key={preguntaActual}>
              <div style={{
                display: 'inline-block', background: '#eef0ff', color: '#4f6ef7',
                borderRadius: '20px', padding: '4px 16px', fontSize: '13px',
                fontWeight: '600', fontFamily: 'Sora, sans-serif', marginBottom: '20px'
              }}>
                Afirmación {preguntaActual + 1}
              </div>

              <h2 style={{
                fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: 'clamp(18px, 3vw, 22px)',
                lineHeight: 1.4, marginBottom: '28px', color: '#1e2140'
              }}>
                "{pregunta.texto}"
              </h2>

              <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '20px', textAlign: 'center' }}>
                ¿Qué tan identificado te sientes con esta afirmación?
              </p>

              {/* Options */}
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
                {[
                  { val: 1, label: 'Para nada' },
                  { val: 2, label: 'Poco' },
                  { val: 3, label: 'Neutral' },
                  { val: 4, label: 'Bastante' },
                  { val: 5, label: 'Muy parecido' },
                ].map(({ val, label }) => {
                  const selected = respuestaActual === val;
                  return (
                    <button key={val} onClick={() => handleRespuesta(val)}
                      style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                        padding: '16px 12px', borderRadius: '14px', minWidth: '80px', flex: '1',
                        border: selected ? '2px solid #4f6ef7' : '2px solid #e5e7f0',
                        background: selected ? '#eef0ff' : 'white',
                        cursor: 'pointer', transition: 'all 0.2s ease',
                        boxShadow: selected ? '0 4px 16px rgba(79,110,247,0.2)' : 'none'
                      }}>
                      <span style={{
                        fontFamily: 'Sora, sans-serif', fontWeight: '700', fontSize: '22px',
                        color: selected ? '#4f6ef7' : '#9ca3af'
                      }}>{val}</span>
                      <span style={{
                        fontSize: '11px', fontWeight: '500', color: selected ? '#4f6ef7' : '#6b7280',
                        textAlign: 'center', lineHeight: 1.2
                      }}>{label}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#9ca3af', marginBottom: '28px' }}>
                <span>← Menos parecido a mí</span>
                <span>Más parecido a mí →</span>
              </div>

              {/* Nav */}
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <button className="btn-secondary" onClick={handleAnterior} disabled={preguntaActual === 0}
                  style={{ opacity: preguntaActual === 0 ? 0.4 : 1 }}>
                  ← Anterior
                </button>
                <button className="btn-primary"
                  onClick={handleSiguiente}
                  disabled={respuestaActual === undefined}
                  style={{ opacity: respuestaActual === undefined ? 0.5 : 1, cursor: respuestaActual === undefined ? 'not-allowed' : 'pointer' }}>
                  {preguntaActual === totalPreguntas - 1 ? 'Ver Resultado ✓' : 'Siguiente →'}
                </button>
              </div>
            </div>

            <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: '13px', marginTop: '16px' }}>
              Responde según tu forma natural de actuar, no como crees que deberías ser
            </p>
          </div>
        )}

        {/* Result Step */}
        {step === 'result' && resultado && (
          <div style={{ maxWidth: '600px', margin: '40px auto' }}>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>{roles[resultado.rol].emoji}</div>
              <div style={{
                display: 'inline-block', padding: '6px 20px', borderRadius: '99px',
                background: roles[resultado.rol].color + '20', color: roles[resultado.rol].color,
                fontWeight: '700', fontFamily: 'Sora, sans-serif', fontSize: '14px', marginBottom: '16px'
              }}>
                Tu Rol Predominante
              </div>
              <h1 style={{
                fontFamily: 'Sora, sans-serif', fontWeight: '800', fontSize: '40px',
                color: roles[resultado.rol].color, marginBottom: '12px'
              }}>
                {roles[resultado.rol].nombre}
              </h1>
              <p style={{ color: '#6b7280', fontSize: '16px', marginBottom: '32px', lineHeight: 1.6 }}>
                {roles[resultado.rol].descripcion}
              </p>

              {/* Score bars */}
              <div style={{ textAlign: 'left', marginBottom: '32px' }}>
                <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: '600', fontSize: '14px', marginBottom: '16px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Puntuaciones por rol
                </h3>
                {Object.entries(resultado.puntos).map(([letra, pts]) => {
                  const r = roles[letra];
                  const maxPts = Math.max(...Object.values(resultado.puntos));
                  return (
                    <div key={letra} style={{ marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontWeight: '600', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          {r.emoji} {r.nombre}
                        </span>
                        <span style={{ fontWeight: '700', color: r.color }}>{pts} pts</span>
                      </div>
                      <div style={{ background: '#f3f4f6', borderRadius: '99px', height: '10px', overflow: 'hidden' }}>
                        <div style={{
                          width: `${(pts / maxPts) * 100}%`, height: '100%',
                          background: r.color, borderRadius: '99px',
                          transition: 'width 1s ease'
                        }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{
                background: '#f9fafb', borderRadius: '12px', padding: '16px', marginBottom: '24px',
                display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '8px'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: '700', fontSize: '16px' }}>{resultado.nombre}</div>
                  <div style={{ color: '#6b7280', fontSize: '12px' }}>Nombre</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: '700', fontSize: '16px' }}>{resultado.codigo}</div>
                  <div style={{ color: '#6b7280', fontSize: '12px' }}>Código</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: '700', fontSize: '13px' }}>{resultado.fecha}</div>
                  <div style={{ color: '#6b7280', fontSize: '12px' }}>Fecha</div>
                </div>
              </div>

              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => router.push('/')}>
                Volver al inicio
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
