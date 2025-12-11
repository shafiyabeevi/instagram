import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/BottomNav';

const Reels = () => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="min-h-screen bg-black relative">
      <div className="h-screen relative">
        <video
          src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="absolute bottom-24 left-0 right-0 px-4">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-3 mb-3">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=creator"
                alt="Creator"
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <span className="text-white font-semibold">creator_hub</span>
              <Button
                size="sm"
                className="ml-auto bg-primary hover:bg-primary/90"
              >
                Follow
              </Button>
            </div>
            <p className="text-white text-sm mb-2">
              Amazing content from our creators 🎬✨ #trending #reels
            </p>
            <p className="text-white/80 text-xs">♫ Original Audio</p>
          </div>
        </div>

        <div className="absolute right-4 bottom-32 flex flex-col gap-6">
          <Button
            variant="ghost"
            size="icon"
            className="text-white flex flex-col h-auto py-2"
            onClick={() => setLiked(!liked)}
          >
            <Heart className={`w-7 h-7 ${liked ? 'fill-red-500 text-red-500' : ''}`} />
            <span className="text-xs mt-1">12.5K</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-white flex flex-col h-auto py-2"
          >
            <MessageCircle className="w-7 h-7" />
            <span className="text-xs mt-1">892</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-white flex flex-col h-auto py-2"
          >
            <Send className="w-7 h-7" />
            <span className="text-xs mt-1">Share</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-white flex flex-col h-auto py-2"
          >
            <Bookmark className="w-7 h-7" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="text-white flex flex-col h-auto py-2"
          >
            <MoreVertical className="w-7 h-7" />
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Reels;
