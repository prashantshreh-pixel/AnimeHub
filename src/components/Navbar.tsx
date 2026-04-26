import { Link } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { signInWithGoogle, logOut } from '../lib/firebase';
import { LogIn, LogOut, User, MessageSquare, Image as ImageIcon, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 my-4 px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 group">
        <Sparkles className="w-8 h-8 text-neon-pink group-hover:rotate-12 transition-transform" />
        <span className="anime-title text-2xl font-bold">AnimaHub</span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2 hover:text-neon-cyan transition-colors">
          <ImageIcon className="w-4 h-4" />
          <span>Gallery</span>
        </Link>
        <Link to="/forum" className="flex items-center gap-2 hover:text-neon-cyan transition-colors">
          <MessageSquare className="w-4 h-4" />
          <span>Forum</span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4">
            <Link to={`/profile/${user.uid}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img 
                src={user.photoURL || 'https://picsum.photos/seed/user/100/100'} 
                alt={user.displayName || 'User'} 
                className="w-8 h-8 rounded-full border border-neon-cyan"
                referrerPolicy="no-referrer"
              />
              <span className="hidden sm:inline text-sm font-medium">{user.displayName}</span>
            </Link>
            <button 
              onClick={logOut}
              className="p-2 hover:text-neon-pink transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <button 
            onClick={signInWithGoogle}
            className="btn-neon flex items-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Login</span>
          </button>
        )}
      </div>
    </nav>
  );
}
