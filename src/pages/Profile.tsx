import { useNavigate } from 'react-router-dom';
import { Settings, Grid, Bookmark, Film, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import BottomNav from '@/components/BottomNav';
import { useAuth } from '@/contexts/AuthContext';

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const userPosts = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=400&fit=crop',
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 bg-card border-b border-border z-40 px-4 py-3">
        <div className="max-w-lg mx-auto flex justify-between items-center">
          <h1 className="text-xl font-semibold text-foreground">{currentUser.username}</h1>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6">
        <div className="flex items-center gap-6 mb-6">
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className="w-24 h-24 rounded-full"
          />
          <div className="flex-1 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xl font-bold text-foreground">142</p>
              <p className="text-sm text-muted-foreground">Posts</p>
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">1.2K</p>
              <p className="text-sm text-muted-foreground">Followers</p>
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">389</p>
              <p className="text-sm text-muted-foreground">Following</p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-semibold text-foreground mb-1">{currentUser.username}</h2>
          <p className="text-sm text-foreground">{currentUser.bio}</p>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-6">
          <Button variant="secondary" className="font-semibold">
            Edit Profile
          </Button>
          <Button variant="secondary" className="font-semibold">
            Share Profile
          </Button>
        </div>

        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="posts">
              <Grid className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="reels">
              <Film className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="saved">
              <Bookmark className="w-4 h-4" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-4">
            <div className="grid grid-cols-3 gap-1">
              {userPosts.map((post, idx) => (
                <div key={idx} className="aspect-square bg-muted rounded overflow-hidden">
                  <img
                    src={post}
                    alt={`Post ${idx + 1}`}
                    className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reels" className="mt-4">
            <div className="text-center py-12 text-muted-foreground">
              <Film className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No reels yet</p>
            </div>
          </TabsContent>

          <TabsContent value="saved" className="mt-4">
            <div className="text-center py-12 text-muted-foreground">
              <Bookmark className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No saved posts yet</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;
