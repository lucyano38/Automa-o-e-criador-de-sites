import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  CreditCard, 
  RefreshCw,
  CheckCircle2,
  Cpu,
  ArrowRight
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

interface IntegratedSiteChatbotProps {
  onOpenWhatsAppWithMessage: (msg: string) => void;
  onNavigateToPlans?: () => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-1',
    sender: 'ai',
    text: 'Olá! Sou o Assistente Oficial do **Foco em Dados** (focoemdados.com.br). Posso responder qualquer dúvida sobre todos os nossos serviços: **Websites e Landing Pages**, **Automação de WhatsApp/Telegram 24h**, **Gestão de Instagram/Facebook**, **Motor de BI por Planilha (grátis até 100 linhas, PRO R$ 29,90/mês)**, **MicroSaaS sob medida**, preços e pagamento via Stripe. Como posso te ajudar?',
    time: 'Agora'
  }
];

const SUGGESTED_QUESTIONS = [
  'Quais serviços vocês oferecem e valores?',
  'Como funciona o Motor de BI por planilha?',
  'Quanto custa uma Landing Page ou Website?',
  'Como funciona a automação de WhatsApp 24h?',
  'Quais as formas de pagamento via Stripe?'
];

export const IntegratedSiteChatbot: React.FC<IntegratedSiteChatbotProps> = ({
  onOpenWhatsAppWithMessage,
  onNavigateToPlans
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/site-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory: messages
            .filter(m => m.id !== 'welcome-1')
            .map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      const data = await res.json();
      const replyText = data?.reply || (
        'O **Foco em Dados** (focoemdados.com.br) oferece soluções completas de Presença Digital e Automação B2B:\n\n' +
        '• **Landing Page de Alta Conversão**: R$ 497,00 (ou até 12x via Stripe)\n' +
        '• **Website Institucional Completo**: R$ 790,00 (ou até 12x via Stripe)\n' +
        '• **Automação de WhatsApp & Telegram 24h**: R$ 590,00 (taxa única de setup)\n' +
        '• **Gestão & Postagens Instagram e Facebook**: R$ 397,00/mês\n' +
        '• **Motor de BI por Planilha**: grátis até 100 linhas · PRO R$ 29,90/mês\n' +
        '• **Análise de Dados & Dashboards (BI)**: R$ 690,00\n' +
        '• **Combo Ecossistema Completo**: R$ 1.190,00\n\n' +
        'Você pode contratar com segurança pelo Stripe ou tirar dúvidas específicas diretamente aqui no chat!'
      );

      const aiReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiReply]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: 'O **Foco em Dados** (focoemdados.com.br) oferece:\n\n' +
          '• **Landing Page de Alta Conversão**: R$ 497,00\n' +
          '• **Website Institucional Completo**: R$ 790,00\n' +
          '• **Automação de WhatsApp 24h**: R$ 590,00 (taxa única)\n' +
          '• **Gestão Instagram & Facebook**: R$ 397,00/mês\n' +
          '• **Motor de BI por Planilha**: grátis até 100 linhas · PRO R$ 29,90/mês\n' +
          '• **Análise de Dados & Dashboards (BI)**: R$ 690,00\n\n' +
          'Todos os serviços contam com pagamento seguro em até 12x ou PIX via **Stripe**!',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper to format bold markdown and lists cleanly
  const renderFormattedText = (rawText: string) => {
    const lines = rawText.split('\n');
    return lines.map((line, lIdx) => {
      const isBullet = line.trim().startsWith('•') || line.trim().startsWith('-');
      const cleanLine = isBullet ? line.replace(/^[\s•-]+/, '').trim() : line;
      const parts = cleanLine.split(/(\*\*.*?\*\*)/g);
      const formattedParts = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={pIdx} className="text-[var(--color-paper)] font-bold">{part.slice(2, -2)}</strong>;
        }
        return part;
      });

      if (isBullet) {
        return (
          <div key={lIdx} className="my-0.5 flex items-start gap-1.5" style={{ color: 'var(--color-ink-2)' }}>
            <span className="mt-0.5 select-none text-xs font-bold" style={{ color: 'var(--color-accent)' }}>—</span>
            <span className="flex-1">{formattedParts}</span>
          </div>
        );
      }

      if (line.trim() === '') {
        return <div key={lIdx} className="h-1.5" />;
      }

      return (
        <p key={lIdx} className="my-0.5 leading-relaxed">
          {formattedParts}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* Floating Chat Drawer Window */}
      {isOpen && (
        <div
            className="w-[90vw] sm:w-[440px] h-[580px] max-h-[85vh] mb-4 flex animate-fade-in flex-col overflow-hidden"
            style={{ backgroundColor: 'var(--color-paper)', border: '1px solid var(--color-ink)', borderRadius: 0, boxShadow: '0 18px 40px rgba(0,0,0,0.14)', color: 'var(--color-ink)' }}
          >
          
          {/* Top Bar */}
          <div className="flex items-center justify-between p-4" style={{ backgroundColor: 'var(--color-card)', borderBottom: '1px solid var(--color-hairline)' }}>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center" style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-paper)', borderRadius: 0 }}>
                  <div className="flex h-full w-full items-center justify-center font-bold" style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-paper)' }}>
                    <Bot className="w-5 h-5" />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 h-3 w-3 animate-pulse" style={{ backgroundColor: 'var(--color-accent)', border: '2px solid var(--color-card)' }}></div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-[14px] font-bold" style={{ color: 'var(--color-ink)', fontFamily: '"Archivo", sans-serif' }}>Consultor IA Oficial</h4>
                  <span className="px-1.5 py-0.5 uppercase" style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, letterSpacing: '0.14em', color: 'var(--color-accent)', border: '1px solid var(--color-hairline)', borderRadius: 0 }}>
                    GEMINI
                  </span>
                </div>
                <p className="text-[10px] font-mono" style={{ color: 'var(--color-muted)' }}>
                  Foco em Dados · Responde qualquer dúvida
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onOpenWhatsAppWithMessage('Olá! Estava no chat do Foco em Dados e gostaria de tirar uma dúvida personalizada.')}
                className="flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]" style={{ backgroundColor: 'var(--color-paper-2)', border: '1px solid var(--color-hairline)', color: 'var(--color-ink)', borderRadius: 0 }}
                title="Falar no WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]" style={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-hairline)', color: 'var(--color-muted)', borderRadius: 0 }}
                title="Fechar Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Questions Chips */}
          <div className="flex gap-2 overflow-x-auto px-4 py-2.5" style={{ backgroundColor: 'var(--color-paper)', borderBottom: '1px solid var(--color-hairline)' }}>
            {SUGGESTED_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="shrink-0 cursor-pointer whitespace-nowrap px-3 py-1.5 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]" style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, letterSpacing: '0.06em', color: 'var(--color-muted)', backgroundColor: 'var(--color-card)', border: '1px solid var(--color-rule)', borderRadius: 0 }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] p-3.5 leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-ink text-paper font-medium'
                      : 'bg-card text-ink-2 border border-[var(--color-hairline)] border-l-2 border-l-accent'
                  }`}
                >
                  {renderFormattedText(m.text)}
                </div>
                <span className="px-1 pt-1 font-mono" style={{ fontSize: 9, color: 'var(--color-muted)' }}>
                  {m.time}
                </span>
              </div>
            ))}

            {isLoading && (
              <div className="flex max-w-[80%] items-center gap-2 p-3 font-mono text-xs" style={{ backgroundColor: 'var(--color-paper-2)', border: '1px solid var(--color-hairline)', color: 'var(--color-muted)', borderRadius: 0 }}>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ color: 'var(--color-accent)' }} />
                <span>Processando resposta com Gemini...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Direct Action Links within Chat */}
          <div className="flex items-center justify-between px-4 py-2 font-mono text-[11px]" style={{ backgroundColor: 'var(--color-card)', borderTop: '1px solid var(--color-hairline)' }}>
            <button
              onClick={() => {
                const el = document.getElementById('servicos-precos');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else if (onNavigateToPlans) onNavigateToPlans();
                setIsOpen(false);
              }}
              className="flex cursor-pointer items-center gap-1.5 font-bold transition-colors hover:opacity-70" style={{ color: 'var(--color-accent)', fontFamily: '"Geist Mono", monospace', fontSize: 11, letterSpacing: '0.04em' }}
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Ver Preços (Stripe)</span>
            </button>

            <button
              onClick={() => onOpenWhatsAppWithMessage('Olá! Estava navegando pelo site e gostaria de solicitar um atendimento.')}
              className="flex cursor-pointer items-center gap-1.5 font-bold transition-colors hover:opacity-70" style={{ color: 'var(--color-ink)', fontFamily: '"Geist Mono", monospace', fontSize: 11, letterSpacing: '0.04em' }}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Falar no WhatsApp</span>
            </button>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 p-3" style={{ backgroundColor: 'var(--color-paper)', borderTop: '1px solid var(--color-hairline)' }}
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Pergunte qualquer dúvida técnica ou comercial..."
              className="flex-1 px-4 py-2.5 text-xs focus:outline-none focus:border-[var(--color-accent)]" style={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-rule)', color: 'var(--color-ink)', borderRadius: 0, fontFamily: '"Archivo", sans-serif' }}
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="flex h-10 w-10 cursor-pointer items-center justify-center font-bold transition-opacity disabled:cursor-not-allowed disabled:opacity-40 hover:opacity-85" style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-paper)', borderRadius: 0 }}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex cursor-pointer items-center gap-3 p-3.5 transition-opacity hover:opacity-90 sm:px-5 sm:py-3.5 uppercase" style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-paper)', borderRadius: 0, fontFamily: '"Geist Mono", monospace', fontSize: 11, letterSpacing: '0.14em' }}
        title="Assistente IA Oficial · Responde qualquer dúvida"
      >
        <div className="relative">
          <Bot className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 animate-ping" style={{ backgroundColor: 'var(--color-accent)' }}></span>
        </div>

        <span className="hidden sm:inline">
          {isOpen ? 'Fechar Assistente' : 'Pergunte Qualquer Coisa · IA'}
        </span>

        <Sparkles className="hidden w-4 w-4 sm:inline" style={{ color: 'var(--color-accent)' }} />
      </button>

    </div>
  );
};
