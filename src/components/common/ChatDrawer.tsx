import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, MessageCircle, Send, X } from 'lucide-react';
import { useYahuud } from '../../context/YahuudContext';
import { formatTimeOnlyID } from '../../utils/format';

const QUICK_REPLIES = [
  'Apakah stok masih ada?',
  'Bisa ambil jam 12 siang?',
  'Titik pick-up tepatnya di sebelah mana?',
];

export const ChatDrawer: React.FC = () => {
  const { activeChatStallId, closeChat, stalls, chats, sendChatMessage } = useYahuud();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const stall = stalls.find((s) => s.id === activeChatStallId);
  const messages = activeChatStallId ? chats[activeChatStallId] ?? [] : [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, activeChatStallId]);

  if (!activeChatStallId || !stall) return null;

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    sendChatMessage(stall.id, text, 'buyer');
    setInput('');
  };

  const waMessage = encodeURIComponent(
    `Halo ${stall.name}, saya mau tanya tentang Pre-Order di Yahuud.`
  );
  const waUrl = `https://wa.me/${stall.whatsappNumber}?text=${waMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
        onClick={closeChat}
      />
      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-slate-100 bg-emerald-600 text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-xl shrink-0">
              {stall.bannerEmoji}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-bold truncate">{stall.name}</h3>
              <p className="text-[11px] text-emerald-100 truncate">
                {stall.ownerName} • Biasanya membalas cepat
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors"
              title="Lanjut via WhatsApp"
            >
              <span>WhatsApp</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Tutup obrolan"
              className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
          {messages.length === 0 && (
            <div className="text-center py-10 text-xs text-slate-500">
              <MessageCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              Mulai obrolan dengan {stall.ownerName} untuk tanya kuota PO atau titik pick-up.
            </div>
          )}
          {messages.map((msg) => {
            const isBuyer = msg.sender === 'buyer';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isBuyer ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                    isBuyer
                      ? 'bg-emerald-600 text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">
                  {formatTimeOnlyID(msg.timestamp)}
                </span>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Quick Reply Templates */}
        <div className="px-3 py-2 border-t border-slate-100 bg-white flex items-center gap-1.5 overflow-x-auto">
          {QUICK_REPLIES.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleSend(q)}
              className="shrink-0 text-[11px] font-semibold px-2.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis pesan untuk penjual..."
            className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-500"
          />
          <button
            type="submit"
            aria-label="Kirim pesan"
            className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
