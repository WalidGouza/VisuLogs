const fs = require('fs');
const path = require('path');

// Ensure log directory exists
const logDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

const logFiles = {
  api: path.join(logDir, 'api.log'),
  access: path.join(logDir, 'access.log')
};

const levels = ['info', 'warn', 'error'];
const routes = ['/api/v1/user', '/api/v1/auth', '/api/v1/payments', '/dashboard'];

function generateLogs() {
  // 1. Generate a JSON API Log (matches our api_json filter)
  const apiLog = {
    timestamp: new Date().toISOString(),
    level: levels[Math.floor(Math.random() * levels.length)],
    message: `Request handled for ${routes[Math.floor(Math.random() * routes.length)]}`,
    service: 'auth-service',
    response_time: Math.floor(Math.random() * 200)
  };
  fs.appendFileSync(logFiles.api, JSON.stringify(apiLog) + '\n');

  // 2. Generate an Nginx-style Access Log (matches our access_log filter)
  const ips = ['192.168.1.1', '10.0.0.5', '172.16.0.20'];
  const statusCodes = [200, 201, 404, 500];
  const accessLog = `${ips[Math.floor(Math.random() * ips.length)]} - - [${new Date().toUTCString()}] "GET /index.html HTTP/1.1" ${statusCodes[Math.floor(Math.random() * statusCodes.length)]} 512 "-" "Mozilla/5.0"\n`;
  fs.appendFileSync(logFiles.access, accessLog);

  console.log('Generated new log batch...');
}

// Generate logs every 3 seconds
setInterval(generateLogs, 3000);