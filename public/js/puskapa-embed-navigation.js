window.addEventListener('message', function (event) {
  // Hanya terima perintah dari landing page PUSKAPA (origin harus persis).
  var allowedOrigins = [
    'https://puskapa.org',
    'https://www.puskapa.org'
  ];
  if (allowedOrigins.indexOf(event.origin) === -1) return;

  var message = event.data;
  if (!message || message.type !== 'PUSKAPA_GIS_NAVIGATION') return;

  if (message.action === 'back') {
    window.history.back();
  } else if (message.action === 'next') {
    window.history.forward();
  } else if (message.action === 'reload') {
    window.location.reload();
  }
});