// src/system-monitor.js
// Muestra información del sistema y actualiza cada N segundos.
// Usa os + setInterval.

const os = require('os');
const { info, warn } = require('./logger');

function humanBytes(bytes) {
  const units = ['B','KB','MB','GB','TB'];
  let i = 0;
  let b = bytes;
  while (b >= 1024 && i < units.length - 1) {
    b /= 1024;
    i++;
  }
  return `${b.toFixed(2)} ${units[i]}`;
}

function snapshot() {
  const memTotal = os.totalmem();
  const memFree = os.freemem();
  const load = os.loadavg(); // 1,5,15 minutos (unix)
  const cpus = os.cpus();

  const data = {
    timestamp: new Date().toISOString(),
    platform: os.platform(),
    hostname: os.hostname(),
    cpus: cpus.length,
    load1: load[0].toFixed(2),
    memTotal: humanBytes(memTotal),
    memFree: humanBytes(memFree),
    memUsedPercent: (((memTotal - memFree) / memTotal) * 100).toFixed(2)
  };

  console.clear();
  console.log('=== MONITOR DEL SISTEMA (actualiza cada 5s) ===');
  console.table(data);

  info('Snapshot de sistema', data);

  // advertencia si consumo > 80%
  if (parseFloat(data.memUsedPercent) > 80) {
    warn('Memoria usada > 80%', { memUsedPercent: data.memUsedPercent });
  }
}

// ejecutar snapshot cada 5 segundos
snapshot();
const interval = setInterval(snapshot, 5000);

// manejar salida limpia con Ctrl+C
process.on('SIGINT', () => {
  console.log('\nMonitor detenido por usuario.');
  clearInterval(interval);
  process.exit(0);
});
