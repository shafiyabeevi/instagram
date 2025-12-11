import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import BottomNav from '@/components/BottomNav';

const Chat = () => {
  const navigate = useNavigate();

  const chats = [
    {
      id: 1,
      username: 'alex_adventures',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      lastMessage: 'Hey! How are you?',
      time: '2m',
      unread: 2,
    },
    {
      id: 2,
      username: 'foodie_sarah',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      lastMessage: 'That looks delicious!',
      time: '1h',
      unread: 0,
    },
    {
      id: 3,
      username: 'travel_mike',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
      lastMessage: 'When are you free?',
      time: '3h',
      unread: 1,
    },
    {
      id: 4,
      username: 'photo_emma',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      lastMessage: 'Thanks for sharing!',
      time: '5h',
      unread: 0,
    },
    {
      id: 5,
      username: 'fitness_john',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
      lastMessage: 'See you at the gym',
      time: '1d',
      unread: 0,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 bg-card border-b border-border z-40 px-4 py-3">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl font-semibold text-foreground">Messages</h1>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search messages..."
              className="pl-10 h-10"
            />
          </div>
        </div>
      </header>

      <div className="max-w-lg mx-auto">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => navigate(`/chat/${chat.id}`)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 cursor-pointer border-b border-border"
          >
            <img
              src={chat.avatar}
              alt={chat.username}
              className="w-14 h-14 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between mb-1">
                <h3 className="font-semibold text-foreground truncate">{chat.username}</h3>
                <span className="text-xs text-muted-foreground ml-2">{chat.time}</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                {chat.unread > 0 && (
                  <span className="ml-2 bg-primary text-primary-foreground text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                    {chat.unread}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default Chat;
