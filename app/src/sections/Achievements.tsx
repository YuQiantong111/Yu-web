import { useState } from 'react';
import {
  Trophy,
  ClipboardCheck,
  Award,
  CalendarCheck,
  Brain,
  Sparkles,
  MessageCircle,
  BookOpen,
  Wind,
  Lock,
  Share2,
  Home,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  condition: string;
  unlocked: boolean;
  unlockedAt?: number;
  color: string;
}

interface AchievementsProps {
  unlockedAchievements: string[];
  onPageChange?: (page: string) => void;
}

const allAchievements: Omit<Achievement, 'unlocked' | 'unlockedAt'>[] = [
  { id: 'first-test', title: '初次探索', description: '完成第一次心理测评', icon: ClipboardCheck, condition: '完成1次测评', color: 'from-blue-400 to-cyan-400' },
  { id: 'test-master', title: '测评达人', description: '完成5次心理测评', icon: Award, condition: '完成5次测评', color: 'from-purple-400 to-pink-400' },
  { id: 'test-expert', title: '测评专家', description: '完成10次心理测评', icon: Trophy, condition: '完成10次测评', color: 'from-yellow-400 to-orange-400' },
  { id: 'mood-logger', title: '情绪记录者', description: '连续7天记录心情', icon: CalendarCheck, condition: '连续记录7天', color: 'from-green-400 to-emerald-400' },
  { id: 'mood-master', title: '情绪大师', description: '连续30天记录心情', icon: CalendarCheck, condition: '连续记录30天', color: 'from-emerald-500 to-teal-500' },
  { id: 'meditation-starter', title: '冥想初学者', description: '完成第一次冥想练习', icon: Brain, condition: '冥想1分钟', color: 'from-violet-400 to-purple-400' },
  { id: 'meditation-master', title: '冥想大师', description: '累计冥想30分钟', icon: Sparkles, condition: '冥想30分钟', color: 'from-fuchsia-400 to-pink-400' },
  { id: 'meditation-guru', title: '冥想 guru', description: '累计冥想2小时', icon: Sparkles, condition: '冥想120分钟', color: 'from-rose-400 to-red-400' },
  { id: 'community-participant', title: '社区参与者', description: '在社区发布第一条动态', icon: MessageCircle, condition: '发布1条动态', color: 'from-sky-400 to-blue-400' },
  { id: 'knowledge-seeker', title: '知识探索者', description: '阅读3篇心理健康文章', icon: BookOpen, condition: '阅读3篇文章', color: 'from-amber-400 to-yellow-400' },
  { id: 'knowledge-master', title: '知识大师', description: '阅读10篇心理健康文章', icon: BookOpen, condition: '阅读10篇文章', color: 'from-orange-400 to-red-400' },
  { id: 'breathing-expert', title: '呼吸专家', description: '完成3次呼吸练习', icon: Wind, condition: '完成3次呼吸练习', color: 'from-cyan-400 to-blue-400' },
  { id: 'breathing-master', title: '呼吸大师', description: '完成10次呼吸练习', icon: Wind, condition: '完成10次呼吸练习', color: 'from-teal-400 to-cyan-400' },
];

export function AchievementsPage({ unlockedAchievements, onPageChange }: AchievementsProps) {
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const achievements: Achievement[] = allAchievements.map((a) => ({
    ...a,
    unlocked: unlockedAchievements.includes(a.id),
    unlockedAt: unlockedAchievements.includes(a.id) ? Date.now() : undefined,
  }));

  const filteredAchievements = achievements.filter((a) => {
    if (filter === 'unlocked') return a.unlocked;
    if (filter === 'locked') return !a.unlocked;
    return true;
  });

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const progress = Math.round((unlockedCount / achievements.length) * 100);

  const handleShare = () => {
    if (selectedAchievement) {
      alert(`分享成就：${selectedAchievement.title}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-600 rounded-full text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            <span>成就系统</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">我的成就</h1>
          <p className="text-gray-600">记录你的成长足迹，解锁更多成就</p>
        </div>

        {/* 进度概览 */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <p className="text-3xl font-bold">{unlockedCount}/{achievements.length}</p>
                <p className="text-white/80">已解锁成就</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold">{progress}%</p>
              <p className="text-white/80">完成进度</p>
            </div>
          </div>
          <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 筛选 */}
        <div className="flex gap-2 mb-6">
          {[
            { key: 'all', label: '全部' },
            { key: 'unlocked', label: '已解锁' },
            { key: 'locked', label: '未解锁' },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as typeof filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === f.key
                  ? 'bg-amber-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* 成就网格 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAchievements.map((achievement) => (
            <button
              key={achievement.id}
              onClick={() => setSelectedAchievement(achievement)}
              className={`relative bg-white rounded-2xl p-5 shadow-lg transition-all duration-300 hover:shadow-xl text-left ${
                achievement.unlocked ? 'hover:-translate-y-1' : 'opacity-60'
              }`}
            >
              {!achievement.unlocked && (
                <div className="absolute top-3 right-3">
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
              )}

              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4 ${
                  achievement.unlocked ? '' : 'grayscale'
                }`}
              >
                <achievement.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="font-bold text-gray-800 mb-1">{achievement.title}</h3>
              <p className="text-gray-500 text-sm mb-2">{achievement.description}</p>
              <p className="text-xs text-gray-400">{achievement.condition}</p>

              {achievement.unlocked && achievement.unlockedAt && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-green-600">
                    解锁于 {new Date(achievement.unlockedAt).toLocaleDateString('zh-CN')}
                  </p>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* 空状态 */}
        {filteredAchievements.length === 0 && (
          <div className="text-center py-16">
            <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">暂无{filter === 'unlocked' ? '已解锁' : '未解锁'}成就</p>
          </div>
        )}
      </div>

      {/* 成就详情对话框 */}
      <Dialog
        open={!!selectedAchievement}
        onOpenChange={() => setSelectedAchievement(null)}
      >
        <DialogContent className="rounded-2xl max-w-md">
          {selectedAchievement && (
            <>
              <DialogHeader>
                <div className="flex flex-col items-center pt-4">
                  <div
                    className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${selectedAchievement.color} flex items-center justify-center mb-4 ${
                      selectedAchievement.unlocked ? '' : 'grayscale'
                    }`}
                  >
                    <selectedAchievement.icon className="w-12 h-12 text-white" />
                  </div>
                  <DialogTitle className="text-xl font-bold text-center">
                    {selectedAchievement.title}
                  </DialogTitle>
                </div>
              </DialogHeader>

              <div className="text-center">
                <p className="text-gray-600 mb-4">{selectedAchievement.description}</p>
                <p className="text-sm text-gray-400 mb-6">
                  解锁条件：{selectedAchievement.condition}
                </p>

                {selectedAchievement.unlocked ? (
                  <div className="bg-green-50 rounded-xl p-4 mb-4">
                    <p className="text-green-600 font-medium">已解锁</p>
                    {selectedAchievement.unlockedAt && (
                      <p className="text-green-500 text-sm mt-1">
                        解锁时间：{new Date(selectedAchievement.unlockedAt).toLocaleString('zh-CN')}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <p className="text-gray-500">未解锁</p>
                    <p className="text-gray-400 text-sm mt-1">继续努力，你离目标不远了！</p>
                  </div>
                )}

                {selectedAchievement.unlocked && (
                  <Button
                    onClick={handleShare}
                    className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-white"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    分享成就
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
