import React from 'react';

const Mapa = () => {
  return (
    /* Contenedor principal: ocupa toda la pantalla sin scroll */
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh', 
      width: '100vw', 
      overflow: 'hidden',
      margin: 0,
      padding: 0
    }}>
      
      {/* HEADER: Se ajusta a su contenido y no empuja al mapa fuera de la pantalla */}
      <header style={{
  backgroundColor: '#ffffff', // Fondo blanco limpio
  color: '#1e293b', // Texto azul pizarra muy oscuro
  padding: '16px 32px',
  flexShrink: 0,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  borderBottom: '1px solid #e2e8f0', // Línea sutil divisoria
  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  zIndex: 10
}}>
  {/* Lado Izquierdo: Logo y Título */}
  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
    <div style={{
      backgroundColor: '#003366',
      color: 'white',
      padding: '8px 12px',
      borderRadius: '8px',
      fontWeight: 'bold',
      fontSize: '0.9rem',
      letterSpacing: '1px'
    }}>
      EJUS
    </div>
    <div>
      <h2 style={{ 
        margin: 0, 
        fontSize: '1.25rem', 
        fontWeight: '700', 
        color: '#0f172a',
        letterSpacing: '-0.025em'
      }}>
        Equipo de Justicia Social 
      </h2>
      <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '500' }}>
        ESTADO LARA | VENEZUELA
      </span>
    </div>
  </div>

  {/* Lado Derecho: Estatus en vivo */}
  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: '#f0fdf4', // Fondo verde muy claro
      padding: '6px 12px',
      borderRadius: '20px',
      border: '1px solid #bbf7d0'
    }}>
      <span style={{
        width: '8px',
        height: '8px',
        backgroundColor: '#22c55e', // Punto verde brillante
        borderRadius: '50%',
        display: 'inline-block'
      }}></span>
      <span style={{ fontSize: '0.75rem', color: '#166534', fontWeight: '600', textTransform: 'uppercase' }}>
        Datos en tiempo real
      </span>
    </div>
    <div style={{ borderLeft: '1px solid #e2e8f0', height: '24px' }}></div>
    <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: '400' }}>
      2026 Dashboard
    </span>
  </div>
</header>

      {/* CONTENEDOR DEL MAPA: Ocupa exactamente el espacio sobrante */}
      <div style={{ flexGrow: 1, width: '100%', position: 'relative' }}>
        <iframe
          src="https://lookerstudio.google.com/embed/reporting/9db98455-e191-49ab-b904-796b6e87249e/page/092kF"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none'
          }}
          allowFullScreen
          sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        ></iframe>
      </div>
    </div>
  );
};

export default Mapa;