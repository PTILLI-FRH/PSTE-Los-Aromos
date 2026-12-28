(function () {
  const currentScript = document.currentScript;
  const stationNumber = Number(currentScript?.dataset?.station || '1');
  if (stationNumber <= 1) return; // La Estación 1 siempre está abierta

  const PANEL_URL = 'panel_comando.html';
  const unlockedMax = Number(localStorage.getItem('pste_frh_unlocked_max') || '1');

  let states = {};
  try {
    states = JSON.parse(localStorage.getItem('pste_frh_states_v1') || '{}');
  } catch (_) {}

  const prevSolved = states[stationNumber - 1] === true;
  if (!prevSolved && unlockedMax < stationNumber) {
    document.documentElement.innerHTML = `
      <body style="background:#020617;color:#38bdf8;font-family:monospace;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;text-align:center;">
        <div style="max-width:440px;border:1px solid #1e293b;background:#0f172a;padding:28px;border-radius:16px;">
          <p style="color:#f87171;font-weight:bold;letter-spacing:2px;margin:0 0 12px;">ACCESO DENEGADO</p>
          <p style="color:#cbd5e1;font-size:14px;line-height:1.5;margin:0 0 20px;">
            Esta estación requiere validar primero la <strong>Estación ${stationNumber - 1}</strong> desde el Panel de Comando.
          </p>
          <a href="${PANEL_URL}" style="display:inline-block;background:#2563eb;color:#fff;text-decoration:none;padding:12px 20px;border-radius:10px;font-weight:bold;font-size:12px;">
            VOLVER AL PANEL DE COMANDO
          </a>
        </div>
      </body>`;
    window.stop?.();
  }
})();