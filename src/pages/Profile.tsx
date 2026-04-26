import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, MapPin, Link as LinkIcon, Instagram, Twitter, Grid, MessageSquare, Heart } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import ArtCard from '../components/ArtCard';

// Reuse mock data for profile posts
const MOCK_PROFILE_POSTS = [
  {
    postId: 'p1',
    authorId: 'u1',
    authorName: 'SoraArt',
    title: 'Cyberpunk Streets',
    description: 'City life',
    imageUrl: 'https://picsum.photos/seed/p1/800/600',
    tags: ['cyberpunk'],
    likesCount: 156,
    createdAt: new Date().toISOString(),
  },
  {
    postId: 'p2',
    authorId: 'u1',
    authorName: 'SoraArt',
    title: 'Mecha Suit V1',
    description: 'Design progress',
    imageUrl: 'https://picsum.photos/seed/p2/800/600',
    tags: ['mecha'],
    likesCount: 89,
    createdAt: new Date().toISOString(),
  }
];

export default function Profile() {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  
  const isOwnProfile = currentUser?.uid === userId;
  const username = isOwnProfile ? currentUser?.displayName : 'ArtMaster_42';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-12"
    >
      <header className="glass-card p-10 relative overflow-hidden flex flex-col md:flex-row gap-10 items-center md:items-end">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-neon-pink/20 to-neon-cyan/20 blur-xl" />
        
        <div className="relative z-10 w-40 h-40 rounded-full border-4 border-neon-cyan overflow-hidden shadow-2xl shadow-neon-cyan/20">
          <img 
            src={isOwnProfile ? currentUser?.photoURL || 'https://picsum.photos/seed/u1/200/200' : 'https://picsum.photos/seed/p1/200/200'}
            alt="ProfileAvatar"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 space-y-4 flex-1 text-center md:text-left">
          <div>
            <h1 className="text-5xl font-black anime-title mb-1">{username}</h1>
            <p className="text-gray-400 max-w-lg">Digital artist specializing in futuristic mecha and vibrant urban landscapes. Join my journey through CyberTokyo!</p>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Neo Tokyo</span>
            <span className="flex items-center gap-1.5"><LinkIcon className="w-4 h-4 text-neon-cyan" /> artstation.com/master</span>
            <div className="flex gap-4 ml-auto">
              <Twitter className="w-5 h-5 hover:text-neon-cyan cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 hover:text-neon-pink cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        {isOwnProfile && (
           <button className="relative z-10 btn-neon">Edit Profile</button>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6">
            <h3 className="font-display uppercase tracking-widest mb-4">Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Masterpieces</span>
                <span className="font-bold">24</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Followers</span>
                <span className="font-bold">1.2k</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Karma</span>
                <span className="font-bold">450</span>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6">
            <h3 className="font-display uppercase tracking-widest mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['Digital Painting', 'Mecha', 'Sci-Fi', '2D', 'Symmetry'].map((skill) => (
                <span key={skill} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-3 space-y-6">
          <div className="flex items-center gap-8 border-b border-white/10 pb-4">
            <button className="flex items-center gap-2 text-neon-cyan">
              <Grid className="w-5 h-5" />
              <span className="font-bold">Gallery</span>
            </button>
            <button className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
              <MessageSquare className="w-5 h-5" />
              <span className="font-bold">Posts</span>
            </button>
            <button className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors">
              <Heart className="w-5 h-5" />
              <span className="font-bold">Liked</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_PROFILE_POSTS.map((post) => (
              <ArtCard key={post.postId} post={post as any} />
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
