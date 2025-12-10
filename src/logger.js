// src/logger.js
// Módulo que exporta funciones para registrar mensajes en consola y en archivo.
// Usa: console, fs, chalk.

const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

const LOGS_DIR = path.join(__dirname, '..', 'logs');
const ACCESS_LOG = path.join(LOGS_DIR, 'access.log');

// Asegurar carpeta logs
if (!fs.existsSync(LOGS_DIR)) {
  fs.mkdirSync(LOGS_DIR, { recursive: true });
}

// helper: escribir línea en archivo (sincrono para sencillez)
function writeLogLine(line) {
  fs.appendFileSync(ACCESS_LOG, line + '\n', { encoding: 'utf8' });
}

// registra acceso normal
function info(message, meta = {}) {
  const timestamp = new Date().toISOString();
  const line = `[INFO] ${timestamp} - ${message} ${JSON.stringify(meta)}`;
  console.log(chalk.green(line));
  writeLogLine(line);
}

// registra advertencia
function warn(message, meta = {}) {
  const timestamp = new Date().toISOString();
  const line = `[WARN] ${timestamp} - ${message} ${JSON.stringify(meta)}`;
  console.warn(chalk.keyword('orange')(line));
  writeLogLine(line);
}

// registra error
function error(message, meta = {}) {
  const timestamp = new Date().toISOString();
  const line = `[ERROR] ${timestamp} - ${message} ${JSON.stringify(meta)}`;
  console.error(chalk.red(line));
  writeLogLine(line);
}

// tabla de objetos
function table(data) {
  console.table(data);
  // opcional: guardar versión plana
  writeLogLine(`[TABLE] ${new Date().toISOString()} - ${JSON.stringify(data)}`);
}

// exportar
module.exports = {
  info,
  warn,
  error,
  table,
  ACCESS_LOG
};
