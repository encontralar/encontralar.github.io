/**
 * Autenticação por token compartilhado (issue #4).
 *
 * Configure no servidor:  API_AUTH_TOKEN=<token forte>
 * Configure no frontend:  VITE_API_TOKEN=<mesmo token> (rebuild do app)
 *
 * Política fail-closed: sem API_AUTH_TOKEN configurado, as rotas protegidas
 * e o WebSocket recusam conexões (503/401) em vez de ficar abertos.
 */
export function requireApiAuth(req, res, next) {
  const token = process.env.API_AUTH_TOKEN;
  if (!token) {
    console.error('[auth] API_AUTH_TOKEN não configurado — requisições bloqueadas (fail-closed).');
    return res.status(503).json({ error: 'Server auth not configured' });
  }
  const provided = (req.headers.authorization || '').replace(/^Bearer\s+/i, '') || req.headers['x-api-key'] || '';
  if (provided !== token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

export function verifyWsToken(req) {
  const token = process.env.API_AUTH_TOKEN;
  if (!token) return false;
  let provided = '';
  try {
    const url = new URL(req.url, 'http://localhost');
    provided = url.searchParams.get('token') || '';
  } catch {}
  if (!provided) {
    provided = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  }
  return provided === token;
}
