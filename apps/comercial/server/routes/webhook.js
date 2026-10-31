import { Router } from 'express';
import { broadcast } from '../ws.js';
import { processIncomingMessage } from '../services/bot.js';
import { sendWhatsAppMessage } from '../services/whatsapp.js';
import { requireApiAuth } from '../auth.js';

export const webhookRouter = Router();

// ─── In-memory conversation store ────────────────────────────────────────────
// In production, replace with a database (MongoDB, PostgreSQL, etc.)
const conversations = new Map(); // phone -> { name, messages[] }

function getOrCreateConversation(phone, name) {
  if (!conversations.has(phone)) {
    conversations.set(phone, { name: name || phone, messages: [] });
  }
  const conv = conversations.get(phone);
  if (name && conv.name === phone) conv.name = name;
  return conv;
}

// ─── GET /webhook — Meta verification handshake ──────────────────────────────
webhookRouter.get('/', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === process.env.WA_VERIFY_TOKEN) {
    console.log('Webhook verified');
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

// ─── POST /webhook — Receive incoming WhatsApp messages ──────────────────────
webhookRouter.post('/', async (req, res) => {
  // Always respond 200 quickly to Meta
  res.sendStatus(200);

  try {
    const entry = req.body?.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;

    if (!value?.messages) return;

    for (const msg of value.messages) {
      if (msg.type !== 'text') continue;

      const from = msg.from;              // phone number e.g. "5592991234567"
      const text = msg.text?.body || '';
      const timestamp = msg.timestamp;

      // Get contact name if available
      const contactName = value.contacts?.[0]?.profile?.name || from;

      // Store in memory
      const conv = getOrCreateConversation(from, contactName);
      const clientMsg = {
        id: msg.id,
        from: 'client',
        text,
        timestamp: Number(timestamp) * 1000,
      };
      conv.messages.push(clientMsg);

      // Broadcast to frontend
      broadcast({
        type: 'new_message',
        phone: from,
        contactName,
        message: clientMsg,
      });

      // Run bot auto-reply
      const { botReply } = await processIncomingMessage(from, text);

      if (botReply) {
        const botMsg = {
          id: `bot_${Date.now()}`,
          from: 'bot',
          text: botReply,
          timestamp: Date.now(),
        };
        conv.messages.push(botMsg);

        broadcast({
          type: 'new_message',
          phone: from,
          contactName,
          message: botMsg,
        });
      }
    }
  } catch (err) {
    console.error('Webhook processing error:', err);
  }
});

// ─── POST /webhook/send — Send a message from the frontend (agent reply) ─────
webhookRouter.post('/send', requireApiAuth, async (req, res) => {
  const { phone, text } = req.body;

  if (!phone || !text) {
    return res.status(400).json({ error: 'phone and text are required' });
  }

  // Send via WhatsApp API
  const result = await sendWhatsAppMessage(phone, text);

  // Store locally
  const conv = getOrCreateConversation(phone, null);
  const agentMsg = {
    id: `agent_${Date.now()}`,
    from: 'agent',
    text,
    timestamp: Date.now(),
  };
  conv.messages.push(agentMsg);

  // Broadcast to other frontend tabs
  broadcast({
    type: 'new_message',
    phone,
    contactName: conv.name,
    message: agentMsg,
  });

  res.json({ ok: true, waResult: result });
});

// ─── GET /webhook/conversations — List all conversations ─────────────────────
webhookRouter.get('/conversations', requireApiAuth, (_req, res) => {
  const list = [];
  for (const [phone, conv] of conversations) {
    const lastMsg = conv.messages[conv.messages.length - 1];
    list.push({
      phone,
      name: conv.name,
      lastMsg: lastMsg?.text || '',
      lastTime: lastMsg?.timestamp || 0,
      messageCount: conv.messages.length,
    });
  }
  // Sort by most recent
  list.sort((a, b) => b.lastTime - a.lastTime);
  res.json(list);
});

// ─── GET /webhook/conversations/:phone — Get messages for a conversation ─────
webhookRouter.get('/conversations/:phone', requireApiAuth, (req, res) => {
  const conv = conversations.get(req.params.phone);
  if (!conv) return res.json({ name: req.params.phone, messages: [] });
  res.json(conv);
});
