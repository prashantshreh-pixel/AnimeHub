import { useState } from 'react';
import { motion } from 'motion/react';
import { ForumThread } from '../types';
import { MessageSquare, User, Clock, ChevronRight, Hash, Filter } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';

const MOCK_THREADS: ForumThread[] = [
  {
    threadId: '1',
    authorId: 'user1',
    authorName: 'Ichigo_San',
    title: 'Top 10 Animes for Spring 2026? What are you watching?',
    content: 'Let\'s talk about the new season...',
    category: 'Discussion',
    repliesCount: 45,
    createdAt: new Date().toISOString(),
  },
  {
    threadId: '2',
    authorId: 'user2',
    authorName: 'Mikasa_Art',
    title: 'Any tips for coloring hair in digital anime style?',
    content: 'I recently switched to CSP and I\'m struggling with blending...',
    category: 'Tutorials',
    repliesCount: 12,
    createdAt: new Date().toISOString(),
  },
  {
    threadId: '3',
    authorId: 'user3',
    authorName: 'OtakuGuru',
    title: 'Theory: The ending of Neon Genesis Genesis',
    content: 'Okay hear me out, the third impact was actually...',
    category: 'Theories',
    repliesCount: 156,
    createdAt: new Date().toISOString(),
  },
  {
    threadId: '4',
    authorId: 'user4',
    authorName: 'FigurineCollector',
    title: 'New Good Smile Company Preorders!',
    content: 'Check out these new prototypes from the expo...',
    category: 'Merch',
    repliesCount: 8,
    createdAt: new Date().toISOString(),
  }
];

export default function Forum() {
  const { user } = useAuth();
  const [threads] = useState<ForumThread[]>(MOCK_THREADS);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black anime-title mb-2">DOJO DISCUSSIONS</h1>
          <p className="text-gray-400">Where legends come to debate and learn.</p>
        </div>
        
        {user && (
          <button className="btn-neon inline-flex items-center gap-2 self-start md:self-center">
            <MessageSquare className="w-5 h-5" />
            <span>Start a Thread</span>
          </button>
        )}
      </header>

      <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
        {['Latest', 'Hot', 'Discussion', 'Tutorials', 'Theories', 'Merch'].map((cat) => (
          <button 
            key={cat}
            className="whitespace-nowrap px-4 py-1 rounded-full glass-card hover:border-neon-cyan transition-colors"
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {threads.map((thread) => (
          <motion.div
            key={thread.threadId}
            whileHover={{ x: 10 }}
            className="glass-card p-6 flex items-center justify-between cursor-pointer group"
          >
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-neon-cyan border border-neon-cyan/30 px-2 py-0.5 rounded">
                  {thread.category}
                </span>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {new Date(thread.createdAt).toLocaleDateString()}
                </span>
              </div>
              
              <h3 className="text-xl font-bold group-hover:text-neon-cyan transition-colors">
                {thread.title}
              </h3>
              
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  <span>{thread.authorName}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4" />
                  <span>{thread.repliesCount} replies</span>
                </div>
              </div>
            </div>
            
            <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-neon-cyan transition-colors" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
