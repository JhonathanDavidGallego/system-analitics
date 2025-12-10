// src/cli-tool.js
// CLI minimal: acepta comandos 'hola', 'tiempo', 'salir'

const readline = require('readline');
const os = require('os');
const { info } = require('./logger');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> '
});

console.log('CLI simple: escribe "hola", "tiempo" o "salir"');
rl.prompt();

rl.on('line', (line) => {
  const input = line.trim().toLowerCase();

  if (input === 'hola') {
    console.log('Hola, aprendiz! 👋');
    info('Comando hola ejecutado');
  } else if (input === 'tiempo') {
    console.log(`Hora del sistema: ${new Date().toLocaleString()}`);
    console.log(`Host: ${os.hostname()}, Plataforma: ${os.platform()}`);
    info('Comando tiempo ejecutado', { host: os.hostname() });
  } else if (input === 'salir') {
    console.log('Saliendo... Hasta luego!');
    info('Comando salir ejecutado');
    rl.close();
    // tambien cerrar proceso
    process.exit(0);
  } else {
    console.log(`Comando desconocido: "${input}". Pruebe 'hola', 'tiempo' o 'salir'.`);
  }

  rl.prompt();
});

rl.on('close', () => {
  console.log('CLI terminado.');
});

