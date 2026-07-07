import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { setupWebSocket } from './ws.js';
import { webhookRouter } from './routes/webhook.js';

const app = express();
const server = createServer(app);

app.use(cors());
app.use(express.json());

// Health check
app.get('/', (_req, res) => res.json({ status: 'ok' }));

// WhatsApp webhook routes
app.use('/webhook', webhookRouter);

// WebSocket for real-time frontend communication
const wss = setupWebSocket(server);

// Make wss accessible to routes
app.set('wss', wss);

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`WebSocket running on ws://localhost:${PORT}`);
});
