import { ArrowRight, Sparkles, Heart, Wind, BookOpen, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CTAProps {
  onPageChange: (page: string) => void;
}

export function CTA({ onPageChange }: CTAProps) {
  const quickLinks = [
    {
      title: '心情日记',
      description: '记录每日心情',
      icon: Heart,
      page: 'mood',
      color: 'from-rose-400 to-pink-400',
    },
    {
      title: '正念计时',
      description: '开始冥想练习',
      icon: Wind,
      page: 'meditation',
      color: 'from-violet-400 to-purple-400',
    },
    {
      title: '知识库',
      description: '学习心理知识',
      icon: BookOpen,
      page: 'knowledge',
      color: 'from-amber-400 to-orange-400',
    },
    {
      title: '我的成就',
      description: '查看成长足迹',
      icon: Trophy,
      page: 'achievements',
      color: 'from-yellow-400 to-amber-400',
    },
  ];

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-500" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />

      {/* 浮动装饰 */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* 主要内容 */}
        <div className="text-center mb-12" data-animate="fade-up">
          {/* 徽章 */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>开启心理健康之旅</span>
          </div>

          {/* 标题 */}
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            开始你的
            <br />
            心理健康之旅
          </h2>

          {/* 描述 */}
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            专业的心理测评工具，科学的放松训练方法，温暖的互助社区。
            让我们一起关注心理健康，呵护心灵成长。
          </p>

          {/* 按钮组 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => onPageChange('scales')}
              className="bg-white text-rose-500 hover:bg-rose-50 rounded-full px-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              立即开始测评
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onPageChange('intervention')}
              className="border-2 border-white/50 text-white hover:bg-white/10 rounded-full px-8 transition-all duration-300 hover:-translate-y-1"
            >
              探索放松资源
            </Button>
          </div>

          {/* 信任指标 */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-white/70 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">15K+</span>
              <span>用户信赖</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">98%</span>
              <span>满意度</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">100%</span>
              <span>隐私保护</span>
            </div>
          </div>
        </div>

        {/* 快捷入口 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => onPageChange(link.page)}
              className="group bg-white/10 backdrop-blur-sm rounded-2xl p-5 hover:bg-white/20 transition-all duration-300 text-left"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
              >
                <link.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-white mb-1">{link.title}</h3>
              <p className="text-white/60 text-sm">{link.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
