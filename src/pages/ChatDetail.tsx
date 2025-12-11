import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send, Phone, Video, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const ChatDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hey! How are you?', sent: false, time: '10:30 AM' },
    { id: 2, text: 'I\'m doing great! How about you?', sent: true, time: '10:32 AM' },
    { id: 3, text: 'Pretty good! Did you see my latest post?', sent: false, time: '10:33 AM' },
    { id: 4, text: 'Yes! The photos are amazing 📸', sent: true, time: '10:35 AM' },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          text: message,
          sent: true,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/chat')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=alex"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h2 className="font-semibold text-foreground">alex_adventures</h2>
              <p className="text-xs text-muted-foreground">Active now</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon">
              <Phone className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Video className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Info className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 max-w-lg mx-auto w-full">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`mb-4 flex ${msg.sent ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[70%] ${msg.sent ? 'order-2' : 'order-1'}`}>
              <div
                className={`rounded-2xl px-4 py-2 ${
                  msg.sent
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground'
                }`}
              >
                <p>{msg.text}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1 px-2">{msg.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border bg-card px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center gap-2">
          <Input
            type="text"
            placeholder="Message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1"
          />
          <Button onClick={handleSend} size="icon" disabled={!message.trim()}>
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatDetail;
