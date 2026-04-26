import { motion } from 'motion/react';
import { ArtPost } from '../types';
import { Heart, MessageCircle, Share2, User } from 'lucide-react';

interface ArtCardProps {
  post: ArtPost;
}

export default function ArtCard({ post }: ArtCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="glass-card group overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={post.imageUrl} 
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button className="p-2 bg-white/20 backdrop-blur rounded-full hover:bg-neon-cyan hover:text-black transition-colors">
            <Heart className="w-6 h-6" />
          </button>
          <button className="p-2 bg-white/20 backdrop-blur rounded-full hover:bg-neon-pink hover:text-black transition-colors">
            <MessageCircle className="w-6 h-6" />
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1 truncate">{post.title}</h3>
        <div className="flex items-center justify-between mt-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden">
               {post.authorAvatar ? (
                 <img src={post.authorAvatar} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
               ) : (
                 <User className="w-4 h-4" />
               )}
            </div>
            <span className="hover:text-neon-cyan transition-colors cursor-pointer">{post.authorName || 'Anonymous'}</span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="w-4 h-4" />
            <span>{post.likesCount}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
