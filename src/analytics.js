// src/analytics.js
// Integra: registro-sistema (logs), cli-tool (entrada), system-monitor (monitoreo).
// Demuestra modularidad y comunicación simple entre módulos usando eventos simples.

const EventEmitter = require('events');
const emitter = new EventEmitter();

const { info, warn } = require('./logger');

// Simular integración: iniciar monitor y aceptar comandos por stdin sin bloquear
// 1) Iniciar monitor (pero en este ejemplo, vamos a llamar snapshot una sola vez y luego interval)
const monitor = require('./system-monitor'); // attenzione: system-monitor inicia su propio interval
info('Analytics: monitor iniciado');

// 2) Exponer eventos para registrar accesos
emitter.on('user:login', (user) => {
  info('Analytics: user login', { user });
});

// 3) Simular algunas acciones
setTimeout(() => {
  emitter.emit('user:login', { id: 's100', name: 'pepito' });
}, 1000);

setTimeout(() => {
  emitter.emit('user:login', { id: 's101', name: 'juana' });
}, 2000);

// 4) Registrar que analytics está corriendo
info('Analytics: sistema de analítica en ejecución. Usa CTRL+C para detener.');

// Manejo de salida
process.on('SIGINT', () => {
  console.log('\nAnalytics detenido por usuario.');
  process.exit(0);
});
