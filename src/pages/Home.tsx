import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import PostCard from '@/components/PostCard';
import BottomNav from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Home = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      username: 'alex_adventures',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&fit=crop',
      likes: 1234,
      caption: 'Mountain views never get old 🏔️✨',
    },
    {
      id: 2,
      username: 'foodie_sarah',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=800&fit=crop',
      likes: 892,
      caption: 'Homemade burger perfection 🍔😋',
    },
    {
      id: 3,
      username: 'travel_mike',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=800&fit=crop',
      likes: 2156,
      caption: 'Beach days are the best days 🌊☀️',
    },
  ]);

  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const handlePost = () => {
    toast({
      title: 'Post Added Successfully',
      description: 'Your post has been shared!',
    });
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 bg-card border-b border-border z-40 px-4 py-3">
        <div className="max-w-lg mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">SocialSnap</h1>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon">
                <PlusCircle className="w-6 h-6" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Post</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Select Image</p>
                </div>
                <Textarea placeholder="Write a caption..." className="min-h-[100px]" />
                <Button onClick={handlePost} className="w-full">Share Post</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
          {['Your Story', 'alex_adventures', 'foodie_sarah', 'travel_mike', 'photo_emma'].map((user, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className={`w-16 h-16 rounded-full p-0.5 ${idx === 0 ? 'bg-muted' : 'bg-gradient-to-tr from-primary via-accent to-primary'}`}>
                <div className="w-full h-full bg-card rounded-full p-0.5">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user}`}
                    alt={user}
                    className="w-full h-full rounded-full"
                  />
                </div>
              </div>
              <span className="text-xs text-foreground max-w-[64px] truncate">{user}</span>
            </div>
          ))}
        </div>

        {posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;
