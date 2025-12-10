// src/registro-sistema.js
// Simula un sistema de accesos y tiempos de proceso utilizando console.* API.

const { info, warn, error, table } = require('./logger');

console.time('proceso-general'); // inicia contador general

console.log('Inicio de simulación de registro del sistema.');

// contador de sesiones
console.count('sesiones'); // 1
info('Usuario conectado', { user: 'andres', sessionId: 's1' });
console.count('sesiones'); // 2
info('Usuario conectado', { user: 'maria', sessionId: 's2' });

// simulamos advertencia
warn('Uso de memoria alto', { usedMB: 512 });

// simulamos error
error('Fallo en procesamiento de tarea', { taskId: 42 });

// mostramos tabla de usuarios conectados
table([
  { id: 's1', user: 'andres', role: 'admin' },
  { id: 's2', user: 'maria', role: 'user' }
]);

console.timeEnd('proceso-general'); // termina contador general
