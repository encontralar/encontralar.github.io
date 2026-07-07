import { sendWhatsAppMessage } from './whatsapp.js';

/**
 * Bot auto-reply rules.
 * Returns a reply string if the bot should respond, or null to let a human handle it.
 */
export function getBotReply(text) {
  const lower = text.toLowerCase().trim();

  // Saudações
  if (/^(oi|olá|ola|bom dia|boa tarde|boa noite|hey|hello|hi)\b/.test(lower)) {
    return '🤖 Olá! Bem-vindo à Distribuidora Manaus. Como posso te ajudar?\n\n1️⃣ Fazer um pedido\n2️⃣ Consultar prazo de entrega\n3️⃣ Status do meu pedido\n4️⃣ Falar com um atendente';
  }

  // Opção 1 - Pedido
  if (lower === '1' || /fazer.*pedido|quero.*pedir|catalogo|catálogo/.test(lower)) {
    return '🤖 Ótimo! Para fazer um pedido, me diga:\n- Qual produto deseja?\n- Quantidade?\n\nOu digite *catalogo* para ver nossos produtos.';
  }

  // Opção 2 - Prazo
  if (lower === '2' || /prazo|entrega|quanto tempo|demora/.test(lower)) {
    return '🤖 Nossos prazos de entrega:\n📍 Manaus centro: 24-48h úteis\n📍 Demais bairros: 48-72h úteis\n📍 Interior do AM: 5-7 dias úteis\n\nDeseja mais informações?';
  }

  // Opção 3 - Status
  if (lower === '3' || /status|rastrear|rastreio|meu pedido|acompanhar/.test(lower)) {
    return '🤖 Para consultar seu pedido, me informe o número do pedido (ex: #2039).';
  }

  // Opção 4 - Atendente
  if (lower === '4' || /atendente|humano|pessoa|falar com/.test(lower)) {
    return '🤖 Ok! Vou transferir você para um atendente. Aguarde um momento... 🙋';
  }

  // Pagamento / PIX
  if (/pix|pagamento|pagar|boleto/.test(lower)) {
    return '🤖 Aceitamos as seguintes formas de pagamento:\n💳 PIX (chave CNPJ)\n📄 Boleto bancário\n💰 Dinheiro na entrega\n\nQual prefere?';
  }

  // Obrigado
  if (/obrigad[ao]|valeu|thanks/.test(lower)) {
    return '🤖 Por nada! 😊 Se precisar de algo mais, é só chamar. Boas compras!';
  }

  // Se não reconheceu, não responde (deixa para o atendente humano)
  return null;
}

/**
 * Process an incoming message: run bot logic and optionally auto-reply.
 * @returns {{ botReply: string | null }}
 */
export async function processIncomingMessage(from, text) {
  const botReply = getBotReply(text);

  if (botReply) {
    await sendWhatsAppMessage(from, botReply);
  }

  return { botReply };
}
