import { useState } from 'react';
import { motion } from 'motion/react';
import ArtCard from '../components/ArtCard';
import { ArtPost } from '../types';
import { Sparkles, Plus, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';

const MOCK_POSTS: ArtPost[] = [
  {
    postId: '1',
    authorId: 'user1',
    authorName: 'SoraArt',
    title: 'Neon Nights in Tokyo',
    description: 'A cyberpunk city scene',
    imageUrl: 'https://picsum.photos/seed/anime1/800/600',
    tags: ['cyberpunk', 'city'],
    likesCount: 1240,
    createdAt: new Date().toISOString(),
  },
  {
    postId: '2',
    authorId: 'user2',
    authorName: 'Yuki_Sensei',
    title: 'Spirit of the Forest',
    description: 'Ancient forest spirits',
    imageUrl: 'https://picsum.photos/seed/anime2/800/600',
    tags: ['spirit', 'nature'],
    likesCount: 892,
    createdAt: new Date().toISOString(),
  },
  {
    postId: '3',
    authorId: 'user3',
    authorName: 'KatsuDraws',
    title: 'Final Battle',
    description: 'Epic confrontation',
    imageUrl: 'https://picsum.photos/seed/anime3/800/600',
    tags: ['action', 'battle'],
    likesCount: 2056,
    createdAt: new Date().toISOString(),
  },
  {
    postId: '4',
    authorId: 'user4',
    authorName: 'Mina_Mina',
    title: 'Quiet Afternoon',
    description: 'Cozy study vibes',
    imageUrl: 'https://picsum.photos/seed/anime4/800/600',
    tags: ['lofi', 'slice-of-life'],
    likesCount: 450,
    createdAt: new Date().toISOString(),
  },
  {
    postId: '5',
    authorId: 'user5',
    authorName: 'Ryu_Art',
    title: 'Dragon Realm',
    description: 'The ancient valley',
    imageUrl: 'https://picsum.photos/seed/anime5/800/600',
    tags: ['fantasy', 'dragons'],
    likesCount: 3200,
    createdAt: new Date().toISOString(),
  },
  {
    postId: '6',
    authorId: 'user6',
    authorName: 'Hina_Chan',
    title: 'Ocean Breeze',
    description: 'Summer at the beach',
    imageUrl: 'https://picsum.photos/seed/anime6/800/600',
    tags: ['summer', 'beach'],
    likesCount: 610,
    createdAt: new Date().toISOString(),
  }
];

export default function Home() {
  const { user } = useAuth();
  const [posts] = useState<ArtPost[]>(MOCK_POSTS);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-8"
    >
      <section className="relative glass-card p-12 overflow-hidden rounded-3xl min-h-[400px] flex flex-col justify-center">
        <div className="absolute inset-0 z-0 opacity-40">
           <img 
             src="https://picsum.photos/seed/hero/1920/1080?blur=5" 
             alt="Hero" 
             className="w-full h-full object-cover"
             referrerPolicy="no-referrer"
           />
        </div>
        
        <div className="relative z-10 space-y-6">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-6xl md:text-8xl font-black anime-title leading-tight">
              SHARE YOUR <br /> OTAKU SOUL
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-300 max-w-2xl"
          >
            Join the elite community of anime artists and enthusiasts. Showcase your masterpieces, join legendary discussions, and build your digital anime identity.
          </motion.p>
          
          {user && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <button className="btn-neon inline-flex items-center gap-2 text-lg px-8 py-3">
                <Plus className="w-5 h-5" />
                <span>Upload Fan Art</span>
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-neon-cyan" />
            <h2 className="text-3xl font-bold font-display uppercase tracking-widest">Trending Now</h2>
          </div>
          <div className="flex gap-4">
            {['All', 'Cyberpunk', 'Fantasy', 'Lofi'].map((category) => (
              <button 
                key={category}
                className="text-sm font-medium hover:text-neon-cyan transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <ArtCard key={post.postId} post={post} />
          ))}
        </div>
      </section>
    </motion.div>
  );
}
