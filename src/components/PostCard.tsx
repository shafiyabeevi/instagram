import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PostCardProps {
  username: string;
  avatar: string;
  image: string;
  likes: number;
  caption: string;
}

const PostCard = ({ username, avatar, image, likes, caption }: PostCardProps) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden mb-4">
      <div className="flex items-center gap-3 p-4">
        <img src={avatar} alt={username} className="w-10 h-10 rounded-full" />
        <span className="font-semibold text-foreground">{username}</span>
      </div>

      <img src={image} alt="Post" className="w-full aspect-square object-cover" />

      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLike}
              className={liked ? 'text-red-500' : ''}
            >
              <Heart className={`w-6 h-6 ${liked ? 'fill-current' : ''}`} />
            </Button>
            <Button variant="ghost" size="icon">
              <MessageCircle className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="icon">
              <Send className="w-6 h-6" />
            </Button>
          </div>
          <Button variant="ghost" size="icon">
            <Bookmark className="w-6 h-6" />
          </Button>
        </div>

        <p className="font-semibold text-sm text-foreground mb-2">{likeCount.toLocaleString()} likes</p>
        <p className="text-foreground">
          <span className="font-semibold mr-2">{username}</span>
          {caption}
        </p>
      </div>
    </div>
  );
};

export default PostCard;
