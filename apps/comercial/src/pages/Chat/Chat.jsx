import { useState, useEffect, useRef, useCallback } from 'react';
import PageLayout from '../../components/PageLayout';
import { FiSend, FiUser, FiMessageCircle, FiWifi, FiWifiOff } from 'react-icons/fi';
import './Chat.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3001';
const API_TOKEN = import.meta.env.VITE_API_TOKEN || '';

function formatTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

export default function Chat() {
  const [contacts, setContacts] = useState([]);
  const [selectedPhone, setSelectedPhone] = useState(null);
  const [messages, setMessages] = useState({});
  const [input, setInput] = useState('');
  const [connected, setConnected] = useState(false);
  const wsRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedPhone]);

  // Load conversations from API on mount
  useEffect(() => {
    fetch(`${API_URL}/webhook/conversations`, {
      headers: { Authorization: `Bearer ${API_TOKEN}` },
    })
      .then((r) => r.json())
      .then((list) => {
        setContacts(list);
        if (list.length > 0 && !selectedPhone) {
          setSelectedPhone(list[0].phone);
        }
        // Load messages for each contact
        for (const c of list) {
          fetch(`${API_URL}/webhook/conversations/${encodeURIComponent(c.phone)}`, {
            headers: { Authorization: `Bearer ${API_TOKEN}` },
          })
            .then((r) => r.json())
            .then((data) => {
              setMessages((prev) => ({ ...prev, [c.phone]: data.messages || [] }));
            })
            .catch(() => {});
        }
      })
      .catch(() => {
        // Server not running — show empty state
      });
  }, []);

  // WebSocket connection with auto-reconnect
  const connectWs = useCallback(() => {
    const ws = new WebSocket(`${WS_URL}?token=${encodeURIComponent(API_TOKEN)}`);
    wsRef.current = ws;

    ws.onopen = () => setConnected(true);
    ws.onclose = () => {
      setConnected(false);
      // Reconnect after 3s
      setTimeout(connectWs, 3000);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'new_message') {
          const { phone, contactName, message } = data;

          // Update messages
          setMessages((prev) => ({
            ...prev,
            [phone]: [...(prev[phone] || []), message],
          }));

          // Update or add contact in sidebar
          setContacts((prev) => {
            const existing = prev.find((c) => c.phone === phone);
            if (existing) {
              return prev.map((c) =>
                c.phone === phone
                  ? { ...c, lastMsg: message.text, lastTime: message.timestamp }
                  : c
              ).sort((a, b) => (b.lastTime || 0) - (a.lastTime || 0));
            }
            return [
              { phone, name: contactName, lastMsg: message.text, lastTime: message.timestamp },
              ...prev,
            ];
          });

          // Auto-select if no conversation selected
          setSelectedPhone((prev) => prev || phone);
        }
      } catch {}
    };
  }, []);

  useEffect(() => {
    connectWs();
    return () => wsRef.current?.close();
  }, [connectWs]);

  // Send message as agent
  const handleSend = async () => {
    if (!input.trim() || !selectedPhone) return;
    const text = input.trim();
    setInput('');

    // Optimistically add to UI
    const optimisticMsg = { id: `local_${Date.now()}`, from: 'agent', text, timestamp: Date.now() };
    setMessages((prev) => ({
      ...prev,
      [selectedPhone]: [...(prev[selectedPhone] || []), optimisticMsg],
    }));

    // Send to backend → WhatsApp
    try {
      await fetch(`${API_URL}/webhook/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${API_TOKEN}` },
        body: JSON.stringify({ phone: selectedPhone, text }),
      });
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const currentMessages = messages[selectedPhone] || [];
  const selectedContact = contacts.find((c) => c.phone === selectedPhone);

  return (
    <PageLayout title="Chat — WhatsApp Atendimento">
      <div className="chat-container">
        <div className="chat-sidebar">
          <div className="chat-sidebar-header">
            <FiMessageCircle />
            <span>Conversas</span>
            <span className={`ws-status ${connected ? 'online' : 'offline'}`}>
              {connected ? <FiWifi /> : <FiWifiOff />}
            </span>
          </div>
          {contacts.length === 0 && (
            <div className="chat-empty-contacts">
              <small>Nenhuma conversa ainda.</small>
              <small>As mensagens do WhatsApp aparecerão aqui automaticamente.</small>
            </div>
          )}
          {contacts.map((c) => (
            <div
              key={c.phone}
              className={`chat-contact ${selectedPhone === c.phone ? 'active' : ''}`}
              onClick={() => setSelectedPhone(c.phone)}
            >
              <div className="contact-avatar">
                <FiUser />
              </div>
              <div className="contact-info">
                <div className="contact-name">{c.name}</div>
                <div className="contact-last">{c.lastMsg}</div>
              </div>
              <div className="contact-meta">
                <span className="contact-time">{formatTime(c.lastTime)}</span>
              </div>
            </div>
          ))}
          <div className="chat-bot-info">
            <small>🤖 Bot ativo — Secretária Eletrônica</small>
            <small>{connected ? '🟢 WhatsApp conectado' : '🔴 Servidor desconectado'}</small>
          </div>
        </div>

        <div className="chat-main">
          {selectedPhone ? (
            <>
              <div className="chat-main-header">
                <FiUser />
                <span>{selectedContact?.name || selectedPhone}</span>
                <small>{selectedPhone}</small>
              </div>
              <div className="chat-messages">
                {currentMessages.map((msg) => (
                  <div key={msg.id} className={`chat-msg chat-msg-${msg.from}`}>
                    <div className="msg-bubble">
                      {msg.text}
                      {msg.timestamp && (
                        <span className="msg-time">{formatTime(msg.timestamp)}</span>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              <div className="chat-input-area">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Digite sua mensagem..."
                  rows={1}
                />
                <button className="send-btn" onClick={handleSend}>
                  <FiSend />
                </button>
              </div>
            </>
          ) : (
            <div className="chat-no-selection">
              <FiMessageCircle size={48} />
              <p>Selecione uma conversa ou aguarde uma nova mensagem do WhatsApp</p>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
