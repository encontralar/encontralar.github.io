import { WebSocketServer } from 'ws';

/** @type {Set<import('ws').WebSocket>} */
const clients = new Set();

export function setupWebSocket(server) {
  const wss = new WebSocketServer({ server });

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
