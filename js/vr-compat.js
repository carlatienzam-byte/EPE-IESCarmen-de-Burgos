/* ════════════════════════════════════════════════════════════════════
   Puente para la versión VR: js/capitan.js se escribió para la versión
   de realidad mixta (objeto MR). Aquí se define lo mínimo que necesita:
   dónde está la cabeza, en qué mundo estás y el aviso «mundo-cambiado».
   ════════════════════════════════════════════════════════════════════ */
(function () {
  if (window.MR) return;
  const camObj = () => { const c = document.querySelector('#camara'); return c && (c.getObject3D('camera') || c.object3D); };
  window.MR = {
    estado: 'vr',
    get mundoActual() { return typeof mundoActual !== 'undefined' ? mundoActual : '#world_1'; },
    cabeza: function (out) {
      out = out || new THREE.Vector3(); const c = camObj();
      if (!c) return out.set(0, 1.6, 0);
      c.updateMatrixWorld(true); return c.getWorldPosition(out);
    },
    enXR: function () { const s = document.querySelector('a-scene'); return !!(s && s.renderer && s.renderer.xr.isPresenting); }
  };
  // goWorld avisa del cambio de mundo (lo usan la pistola y el capitán)
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.goWorld !== 'function') return;
    const original = window.goWorld;
    window.goWorld = function (id) {
      original(id);
      const s = document.querySelector('a-scene'); if (s) s.emit('mundo-cambiado', { mundo: id });
    };
  });
})();
