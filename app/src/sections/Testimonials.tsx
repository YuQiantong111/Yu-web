import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: '林小雨',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    role: '大学生',
    content:
      '考试焦虑一直困扰着我，通过GAD-7测评我发现自己有中度焦虑。按照平台推荐的呼吸练习和冥想方法，坚持了两周后，焦虑感明显减轻了。',
    rating: 5,
  },
  {
    id: 2,
    name: '张思远',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    role: '职场新人',
    content:
      '工作压力大，睡眠质量很差。做了睡眠质量测评后，我开始尝试平台推荐的身体扫描冥想，现在入睡快多了，白天精神也好很多。',
    rating: 5,
  },
  {
    id: 3,
    name: '王诗涵',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    role: '自由职业者',
    content:
      '匿名社区让我找到了很多有相似经历的朋友，大家互相鼓励、分享经验，让我不再感到孤单。感谢心晴驿站提供的温暖平台。',
    rating: 5,
  },
  {
    id: 4,
    name: '陈浩然',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    role: '研究生',
    content:
      'PHQ-9测评帮助我认识到自己的情绪状态，及时寻求了专业帮助。平台的危机预警功能真的很重要，可能救了很多人的命。',
    rating: 5,
  },
  {
    id: 5,
    name: '李梦瑶',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
    role: '教师',
    content:
      'MBTI测评让我更了解自己的性格特点，也帮助我更好地理解学生。这个平台不仅帮助个人成长，也对教育工作有很大启发。',
    rating: 5,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/50 via-transparent to-rose-50/50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* 标题 */}
        <div className="text-center mb-12 lg:mb-16" data-animate="fade-up">
          <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 rounded-full text-sm font-medium mb-4">
            用户心声
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            他们的故事
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            来自真实用户的反馈，见证心晴驿站如何帮助他们改善心理健康
          </p>
        </div>

        {/* 轮播容器 */}
        <div className="relative max-w-4xl mx-auto" data-animate="scale-in">
          {/* 主卡片 */}
          <div className="relative bg-white rounded-3xl p-8 lg:p-12 shadow-xl shadow-rose-100/50">
            {/* 引号装饰 */}
            <Quote className="absolute top-6 left-6 w-12 h-12 text-rose-100" />

            {/* 内容 */}
            <div className="relative">
              {/* 评分 */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* 评价内容 */}
              <p className="text-lg lg:text-xl text-gray-700 leading-relaxed mb-8">
                "{testimonials[currentIndex].content}"
              </p>

              {/* 用户信息 */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentIndex].avatar}
                  alt={testimonials[currentIndex].name}
                  className="w-14 h-14 rounded-full object-cover ring-4 ring-rose-100"
                />
                <div>
                  <h4 className="font-bold text-gray-800">{testimonials[currentIndex].name}</h4>
                  <p className="text-sm text-gray-500">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 导航按钮 */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goToPrev}
              className="p-3 bg-white rounded-full shadow-lg shadow-rose-100 hover:shadow-xl hover:shadow-rose-200 text-gray-600 hover:text-rose-500 transition-all duration-300 hover:-translate-x-1"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* 指示器 */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(index);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-rose-500'
                      : 'bg-rose-200 hover:bg-rose-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-3 bg-white rounded-full shadow-lg shadow-rose-100 hover:shadow-xl hover:shadow-rose-200 text-gray-600 hover:text-rose-500 transition-all duration-300 hover:translate-x-1"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
