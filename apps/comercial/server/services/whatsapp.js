const GRAPH_API = 'https://graph.facebook.com/v21.0';

/**
 * Send a text message via WhatsApp Business Cloud API.
 * @param {string} to - Recipient phone number (e.g. "5592991234567")
 * @param {string} text - Message text
 */
export async function sendWhatsAppMessage(to, text) {
  const phoneNumberId = process.env.WA_PHONE_NUMBER_ID;
  const token = process.env.WA_ACCESS_TOKEN;

  if (!phoneNumberId || !token) {
    console.error('WhatsApp API credentials not configured');
    return null;
  }

  const url = `${GRAPH_API}/${phoneNumberId}/messages`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: { body: text },
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    console.error('WhatsApp API error:', data);
    return null;
  }

  console.log(`Message sent to ${to}`);
  return data;
}
