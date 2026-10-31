import { WebSocketServer } from 'ws';
import { verifyWsToken } from './auth.js';

/** @type {Set<import('ws').WebSocket>} */
const clients = new Set();

export function setupWebSocket(server) {
  const wss = new WebSocketServer({ noServer: true });

  // Segurança (issue #4): só aceita conexões com token válido
  // (ws://host/?token=... ou header Authorization: Bearer ...)
  server.on('upgrade', (req, socket, head) => {
    if (!verifyWsToken(req)) {
      console.warn('[ws] conexão WebSocket rejeitada: token ausente ou inválido');
      socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit('connection', ws, req);
    });
  });

  wss.on('connection', (ws) => {
    clients.add(ws);
    console.log('Frontend connected via WebSocket');

    ws.on('close', () => {
      clients.delete(ws);
      console.log('Frontend disconnected');
    });
  });

  return wss;
}

/**
 * Broadcast a message to all connected frontend clients.
 */
export function broadcast(data) {
  const payload = JSON.stringify(data);
  for (const client of clients) {
    if (client.readyState === 1) {
      client.send(payload);
    }
  }
}
