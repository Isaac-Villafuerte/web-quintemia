// ***** Manage Logs in a file ******

const fs = require("fs");
const p = require('path');
const { format, startOfWeek } = require('date-fns');
const { formatInTimeZone } = require('date-fns-tz');

const logsPath = "/logs";
const logsDirectory = p.join(__dirname, logsPath);
const timeZone = 'America/Mexico_City';

function ensureLogDirectoryExists() {
  if (!fs.existsSync(logsDirectory)) {
    fs.mkdirSync(logsDirectory, { recursive: true });
  }
}

function getLogFileName() {
  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  return `${logsDirectory}/log-${format(weekStart, 'yyyy-MM-dd')}.txt`;
}

function logMessage(message) {
  ensureLogDirectoryExists();
  const now = new Date();
  const logFileName = getLogFileName();
  const logMessage = `${formatInTimeZone(now, timeZone, 'yyyy.MM.dd HH:mm:ss')} - ${message}\n`;

  fs.appendFile(logFileName, logMessage, (err) => {
    if (err) {
      console.error('Error al escribir en el archivo de logs:', err);
    }
  });
}

function logError(error) {
  ensureLogDirectoryExists();
  const now = new Date();
  const logFileName = getLogFileName();
  const errorMessage = `${formatInTimeZone(now, timeZone, 'yyyy.MM.dd HH:mm:ss')} - (logger) ERROR: ${error.stack}\n`;

  fs.appendFile(logFileName, errorMessage, (err) => {
    if (err) {
      console.error('Error al escribir en el archivo de logs:', err);
    }
  });
}

function setupLogger() {
  const originalConsoleLog = console.log;
  console.log = (...args) => {
    const message = args.map(arg => (typeof arg === 'object' ? JSON.stringify(arg,null,2) : arg)).join(' ');
    logMessage(message);
    originalConsoleLog.apply(console, args);
  };

  const originalConsoleError = console.error;
  console.error = (...args) => {
    const message = args.map(arg => (typeof arg === 'object' ? JSON.stringify(arg,null,2) : arg)).join(' ');
    logError(message);
    originalConsoleError.apply(console, args);
  };
}

function setLogsRoute (app){
  app.get('/logs', (req, res) => {
    const logsFile = getLogFileName();
    if(!fs.existsSync(logsFile)){
      res.send("Archivo de logs vacio o no existente");
      return;
    }
    res.sendFile(logsFile);
  })
}

// Manejar errores no capturados y registrarlos en un archivo
process.on('uncaughtException', (err) => {
  console.log('Error no capturado:', err);
  ensureLogDirectoryExists();
  const now = new Date();
  const logFileName = getLogFileName();
  const errorMessage = `${formatInTimeZone(now, timeZone, 'yyyy.MM.dd HH:mm:ss')} - (uncaughtException) EN SERVER - ERROR: \n${err}\n${err.stack}\n`;

  fs.appendFile(logFileName, errorMessage, (err) => {
    if (err) {
      console.log('Error al escribir en el archivo de logs:', err);
    }
  });
});

// También manejar promesas no capturadas
process.on('unhandledRejection', (reason, promise) => {
  console.log('Unhandled Rejection at:', promise, 'reason:', reason);
  // Registrar el error en un archivo de logs
  fs.appendFile('./logs/error.log', `${new Date().toISOString()} - Unhandled Rejection at: ${promise} reason: ${reason}\n`, (error) => {
    if (error) {
      console.error('Error al escribir en el archivo de logs:', error);
    }
  });
});

// Ejemplo de un error forzado para propósitos de demostración
// setTimeout(() => {
//   throw new Error('¡Este es un error forzado para demostrar el manejo de errores!');
// }, 5000);  // Se simula un error después de 5 segundos

module.exports = {
  setupLogger,
  setLogsRoute,
};