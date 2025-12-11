import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import BottomNav from '@/components/BottomNav';

const Search = () => {
  const categories = [
    { name: 'Travel', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=400&fit=crop' },
    { name: 'Food', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop' },
    { name: 'Nature', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop' },
    { name: 'Cars', image: 'https://images.unsplash.com/photo-1494905998402-395d579af36f?w=400&h=400&fit=crop' },
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=400&fit=crop' },
    { name: 'Music', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop' },
    { name: 'Trending', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop' },
    { name: 'Reels', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=400&fit=crop' },
  ];

  const exploreImages = [
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1499363536502-87642509e31b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1482686115713-0fbcaced6e28?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1485081669829-bacb8c7bb1f3?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1494256997604-768d1f608cac?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=400&h=400&fit=crop',
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 bg-card border-b border-border z-40 px-4 py-3">
        <div className="max-w-lg mx-auto">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search..."
              className="pl-10 h-10"
            />
          </div>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-4">
        <h2 className="text-lg font-semibold text-foreground mb-4">Categories</h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {categories.map((category) => (
            <div
              key={category.name}
              className="relative rounded-xl overflow-hidden cursor-pointer group h-32"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <span className="text-white font-semibold text-lg">{category.name}</span>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-lg font-semibold text-foreground mb-4">Explore</h2>
        <div className="grid grid-cols-3 gap-1">
          {exploreImages.map((image, idx) => (
            <div
              key={idx}
              className="aspect-square bg-muted rounded overflow-hidden cursor-pointer"
            >
              <img
                src={image}
                alt={`Explore ${idx + 1}`}
                className="w-full h-full object-cover hover:opacity-90 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Search;
