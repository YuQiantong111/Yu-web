import { useState } from 'react';
import { ArrowRight, Clock, FileQuestion, Info, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { allScales } from '@/data/scales';
import type { Scale } from '@/types';

interface ScaleListProps {
  onStartTest: (scale: Scale) => void;
}

export function ScaleList({ onStartTest }: ScaleListProps) {
  const [hoveredScale, setHoveredScale] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const scaleImages: Record<string, string> = {
    phq9: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=800&fit=crop',
    gad7: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop',
    sleep: 'https://images.unsplash.com/photo-1515894203077-9cd36032142f?w=800&h=800&fit=crop',
    mbti: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=800&fit=crop',
    stress: 'https://images.unsplash.com/photo-1541199249251-f713e61b54bd?w=800&h=800&fit=crop',
    emotion: 'https://images.unsplash.com/photo-1493836512294-502baa1986e2?w=800&h=800&fit=crop',
    relationship: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=800&fit=crop',
  };

  const categories = [
    { id: 'mood', label: '情绪评估', color: 'bg-rose-100 text-rose-600' },
    { id: 'personality', label: '性格测评', color: 'bg-violet-100 text-violet-600' },
    { id: 'sleep', label: '睡眠健康', color: 'bg-indigo-100 text-indigo-600' },
    { id: 'stress', label: '压力管理', color: 'bg-amber-100 text-amber-600' },
    { id: 'social', label: '人际关系', color: 'bg-emerald-100 text-emerald-600' },
  ];

  const getScaleCategory = (scaleId: string): string => {
    const categoryMap: Record<string, string> = {
      phq9: 'mood',
      gad7: 'mood',
      sleep: 'sleep',
      mbti: 'personality',
      stress: 'stress',
      emotion: 'mood',
      relationship: 'social',
    };
    return categoryMap[scaleId] || 'mood';
  };

  const filteredScales = allScales.filter((scale) => {
    const matchesSearch =
      scale.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scale.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      !selectedCategory || getScaleCategory(scale.id) === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-16 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题 */}
        <div className="text-center mb-12 lg:mb-16" data-animate="fade-up">
          <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 rounded-full text-sm font-medium mb-4">
            专业测评
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            心理测评工具
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            基于国际标准化量表，科学评估您的心理状态，帮助您更好地了解自己
          </p>
        </div>

        {/* 搜索和筛选 */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索测评..."
              className="pl-12 pr-4 py-3 rounded-xl border-gray-200 focus:border-rose-300 focus:ring-rose-200"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !selectedCategory
                  ? 'bg-rose-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              全部
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-rose-500 text-white'
                    : `${cat.color} hover:opacity-80`
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 量表卡片网格 */}
        <div
          data-stagger
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredScales.map((scale) => (
            <div
              key={scale.id}
              data-stagger-item
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-rose-100/50 hover:shadow-xl hover:shadow-rose-200/50 transition-all duration-500"
              onMouseEnter={() => setHoveredScale(scale.id)}
              onMouseLeave={() => setHoveredScale(null)}
            >
              {/* 图片 */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={scaleImages[scale.id]}
                  alt={scale.name}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    hoveredScale === scale.id ? 'scale-110' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {/* 时长标签 */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm text-gray-700">
                  <Clock className="w-4 h-4" />
                  <span>{scale.totalQuestions * 2}分钟</span>
                </div>

                {/* 详情弹窗按钮 */}
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                      <Info className="w-4 h-4 text-gray-600" />
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle className="text-xl">{scale.name}</DialogTitle>
                      <DialogDescription className="text-gray-600 mt-2">
                        {scale.description}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-800 mb-2">评估维度</h4>
                      <div className="space-y-2">
                        {scale.interpretations.map((interp, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 p-3 bg-rose-50 rounded-xl"
                          >
                            <FileQuestion className="w-5 h-5 text-rose-500 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-gray-800">{interp.dimension}</p>
                              <p className="text-sm text-gray-600">{interp.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                {/* 分类标签 */}
                <div className="absolute bottom-4 left-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      categories.find((c) => c.id === getScaleCategory(scale.id))?.color
                    }`}
                  >
                    {categories.find((c) => c.id === getScaleCategory(scale.id))?.label}
                  </span>
                </div>
              </div>

              {/* 内容 */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-rose-500 transition-colors">
                  {scale.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                  {scale.shortDescription}
                </p>

                {/* 题目数量 */}
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                  <FileQuestion className="w-4 h-4" />
                  <span>{scale.totalQuestions}道题目</span>
                </div>

                {/* 开始按钮 */}
                <Button
                  onClick={() => onStartTest(scale)}
                  className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-xl group/btn"
                >
                  开始测评
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* 空状态 */}
        {filteredScales.length === 0 && (
          <div className="text-center py-16">
            <FileQuestion className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">没有找到匹配的测评</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory(null);
              }}
              className="mt-4 text-rose-500 hover:underline"
            >
              清除筛选条件
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
