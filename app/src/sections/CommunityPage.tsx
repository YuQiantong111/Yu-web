import { useState } from 'react';
import { Heart, MessageCircle, Send, User, Shield, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { communityPosts } from '@/data/scales';
import type { CommunityPost } from '@/types';

interface CommunityPageProps {
  onPageChange?: (page: string) => void;
}

export function CommunityPage({ onPageChange }: CommunityPageProps) {
  const [posts, setPosts] = useState<CommunityPost[]>(communityPosts);
  const [newPost, setNewPost] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [nickname, setNickname] = useState('');

  const handleSubmit = () => {
    if (!newPost.trim()) return;

    const post: CommunityPost = {
      id: Date.now().toString(),
      content: newPost,
      anonymous: isAnonymous,
      nickname: isAnonymous ? undefined : nickname || '匿名用户',
      timestamp: Date.now(),
      likes: 0,
      comments: 0,
    };

    setPosts([post, ...posts]);
    setNewPost('');
  };

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 1) return '刚刚';
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return new Date(timestamp).toLocaleDateString('zh-CN');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white pt-20 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 返回导航 */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => onPageChange?.('home')}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm text-gray-600 hover:text-rose-500 hover:shadow-md transition-all"
          >
            <Home className="w-4 h-4" />
            <span>返回首页</span>
          </button>
        </div>

        {/* 标题 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">匿名社区</h1>
          <p className="text-gray-600">在这里分享你的感受，找到共鸣和支持</p>
        </div>

        {/* 隐私提示 */}
        <div className="flex items-center gap-2 p-4 bg-blue-50 rounded-xl mb-6">
          <Shield className="w-5 h-5 text-blue-500 flex-shrink-0" />
          <p className="text-sm text-blue-700">
            社区内容经过审核，禁止人身攻击和不当言论。我们致力于维护一个温暖、安全的交流环境。
          </p>
        </div>

        {/* 发帖框 */}
        <div className="bg-white rounded-2xl shadow-lg shadow-rose-100/50 p-6 mb-8">
          <Textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="分享你的心情和故事..."
            className="border-gray-200 focus:border-rose-300 focus:ring-rose-200 rounded-xl resize-none mb-4"
            rows={4}
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch checked={isAnonymous} onCheckedChange={setIsAnonymous} />
                <span className="text-sm text-gray-600">匿名发布</span>
              </div>
              {!isAnonymous && (
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="输入昵称"
                  className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-rose-300"
                />
              )}
            </div>
            <Button
              onClick={handleSubmit}
              disabled={!newPost.trim()}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-full px-6"
            >
              <Send className="w-4 h-4 mr-2" />
              发布
            </Button>
          </div>
        </div>

        {/* 帖子列表 */}
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6"
            >
              {/* 头部 */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-rose-300 to-pink-300 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    {post.anonymous ? '匿名用户' : post.nickname}
                  </p>
                  <p className="text-sm text-gray-400">{formatTime(post.timestamp)}</p>
                </div>
              </div>

              {/* 内容 */}
              <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>

              {/* 操作 */}
              <div className="flex items-center gap-6">
                <button
                  onClick={() => handleLike(post.id)}
                  className="flex items-center gap-2 text-gray-500 hover:text-rose-500 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-500 hover:text-rose-500 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm">{post.comments}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 底部提示 */}
        <div className="text-center mt-8 text-gray-400 text-sm">
          <p>已经到底了，来分享你的第一条动态吧</p>
        </div>
      </div>
    </div>
  );
}
