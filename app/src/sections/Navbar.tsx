import { useState, useEffect } from 'react';
import { Menu, X, User, Heart, BookOpen, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: '首页' },
    { id: 'scales', label: '心理测评' },
    { id: 'mood', label: '心情日记' },
    { id: 'knowledge', label: '知识库' },
    { id: 'intervention', label: '放松训练' },
    { id: 'firstaid', label: '情绪急救' },
    { id: 'community', label: '社区' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-pink-100/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => onPageChange('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-200 group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              心晴驿站
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onPageChange(link.id)}
                className={`relative px-3 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  currentPage === link.id
                    ? 'text-rose-600 bg-rose-50'
                    : 'text-gray-600 hover:text-rose-500 hover:bg-rose-50/50'
                }`}
              >
                {link.label}
                {currentPage === link.id && (
                  <span className="absolute inset-0 rounded-full bg-rose-100/50 animate-pulse" />
                )}
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => onPageChange('achievements')}
              className="p-2 text-gray-500 hover:text-amber-500 hover:bg-amber-50 rounded-full transition-all duration-300"
              title="成就"
            >
              <Trophy className="w-5 h-5" />
            </button>
            <button
              onClick={() => onPageChange('knowledge')}
              className="p-2 text-gray-500 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all duration-300"
              title="知识库"
            >
              <BookOpen className="w-5 h-5" />
            </button>
            <Button
              variant="outline"
              className="border-rose-200 text-rose-600 hover:bg-rose-50 rounded-full px-5"
            >
              <User className="w-4 h-4 mr-2" />
              登录
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all duration-300"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-rose-100 animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onPageChange(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-4 py-3 text-left font-medium rounded-xl transition-all duration-300 ${
                    currentPage === link.id
                      ? 'text-rose-600 bg-rose-50'
                      : 'text-gray-600 hover:text-rose-500 hover:bg-rose-50/50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2 border-t border-rose-100 mt-2">
                <button
                  onClick={() => {
                    onPageChange('achievements');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left font-medium rounded-xl text-gray-600 hover:text-amber-500 hover:bg-amber-50 transition-all"
                >
                  <Trophy className="w-4 h-4 inline mr-2" />
                  我的成就
                </button>
                <Button
                  variant="outline"
                  className="w-full border-rose-200 text-rose-600 hover:bg-rose-50 rounded-xl mt-2"
                >
                  <User className="w-4 h-4 mr-2" />
                  登录
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
