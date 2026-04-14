import { Heart, Shield, Sparkles, Target } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Shield,
      title: '隐私保护',
      description: '所有测评数据仅存储在您的设备上，我们不会收集任何个人信息',
    },
    {
      icon: Sparkles,
      title: '科学专业',
      description: '采用国际标准化量表，确保测评结果的准确性和可靠性',
    },
    {
      icon: Target,
      title: '个性化建议',
      description: '根据测评结果提供针对性的改善建议和资源推荐',
    },
    {
      icon: Heart,
      title: '温暖陪伴',
      description: '匿名社区让您找到共鸣，互相支持，共同成长',
    },
  ];

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-rose-50/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* 左侧图片 */}
          <div className="relative" data-animate="fade-up">
            <div className="relative aspect-[4/3] max-w-lg mx-auto lg:mx-0">
              {/* 背景装饰 */}
              <div className="absolute -top-6 -left-6 w-full h-full bg-rose-100 rounded-[2rem]" />
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-pink-100 rounded-[2rem]" />

              {/* 主图 */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-rose-200/50">
                <img
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1000&h=1000&fit=crop"
                  alt="关于心晴驿站"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 浮动卡片 */}
              <div className="absolute -bottom-4 -right-4 lg:right-8 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
                    <Heart className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">用心呵护</p>
                    <p className="text-sm text-gray-500">每一颗心灵</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧内容 */}
          <div data-animate="fade-up">
            <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 rounded-full text-sm font-medium mb-4">
              关于我们
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              关于心晴驿站
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              心晴驿站是一个专注于心理健康的在线平台，致力于为用户提供专业、便捷、私密的心理健康服务。
              我们相信，每个人都值得被倾听，每颗心灵都需要被呵护。
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              通过科学的心理测评工具和有效的放松训练方法，我们帮助用户更好地了解自己的心理状态，
              学习应对压力和情绪管理的技巧，提升整体生活质量。
            </p>

            {/* 特色列表 */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-500">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
