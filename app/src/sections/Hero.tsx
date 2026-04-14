import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Sparkles, Shield, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroProps {
  onPageChange: (page: string) => void;
}

export function Hero({ onPageChange }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 标题动画
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 }
      );

      // 图片动画
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: 100, rotateY: 15 },
        { opacity: 1, x: 0, rotateY: 0, duration: 1.2, ease: 'power3.out' }
      );

      // 按钮动画
      gsap.fromTo(
        '.hero-btn',
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)', delay: 0.8 }
      );

      // 浮动装饰动画
      gsap.to('.floating-decor', {
        y: -15,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.5,
      });

      // 背景渐变动画
      gsap.to('.gradient-bg', {
        backgroundPosition: '200% 200%',
        duration: 15,
        ease: 'none',
        repeat: -1,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* 动态背景 */}
      <div
        className="gradient-bg absolute inset-0 bg-gradient-to-br from-rose-50 via-fuchsia-50 to-pink-50"
        style={{ backgroundSize: '200% 200%', backgroundPosition: '0% 0%' }}
      />

      {/* 装饰圆形 */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-rose-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-fuchsia-200/20 rounded-full blur-3xl" />

      {/* 浮动装饰元素 */}
      <div className="floating-decor absolute top-32 right-1/4 w-8 h-8 bg-rose-300/50 rounded-lg rotate-12" />
      <div className="floating-decor absolute top-48 left-1/4 w-6 h-6 bg-pink-300/50 rounded-full" />
      <div className="floating-decor absolute bottom-32 left-1/3 w-10 h-10 bg-fuchsia-300/40 rounded-xl -rotate-12" />
      <div className="floating-decor absolute top-1/3 right-20 w-4 h-4 bg-rose-400/50 rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* 左侧内容 */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm shadow-rose-100 mb-6">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span className="text-sm text-gray-600">专业心理健康服务平台</span>
            </div>

            <h1
              ref={titleRef}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6"
            >
              关注心理健康
              <br />
              <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                呵护心灵成长
              </span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              专业的心理测评工具，科学的放松训练方法，帮助你更好地了解自己，缓解压力，提升生活质量。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={() => onPageChange('scales')}
                className="hero-btn bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-full px-8 shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-300 transition-all duration-300 hover:-translate-y-1"
              >
                开始心理测评
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onPageChange('intervention')}
                className="hero-btn border-2 border-rose-200 text-rose-600 hover:bg-rose-50 rounded-full px-8 transition-all duration-300 hover:-translate-y-1"
              >
                了解更多
              </Button>
            </div>

            {/* 信任指标 */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-10">
              <div className="flex items-center gap-2 text-gray-500">
                <Shield className="w-5 h-5 text-rose-400" />
                <span className="text-sm">隐私保护</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Heart className="w-5 h-5 text-rose-400" />
                <span className="text-sm">专业测评</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Sparkles className="w-5 h-5 text-rose-400" />
                <span className="text-sm">科学干预</span>
              </div>
            </div>
          </div>

          {/* 右侧图片 */}
          <div ref={imageRef} className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* 图片背景装饰 */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-200 to-pink-200 rounded-[2rem] rotate-6 scale-95 opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-200 to-rose-200 rounded-[2rem] -rotate-3 scale-90 opacity-30" />

              {/* 主图 */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-rose-200/50">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1000&h=1000&fit=crop"
                  alt="心理健康"
                  className="w-full h-full object-cover"
                />
                {/* 图片渐变叠加 */}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 to-transparent" />
              </div>

              {/* 浮动卡片 */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl shadow-rose-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-rose-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">10K+</p>
                    <p className="text-sm text-gray-500">用户信赖</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl shadow-rose-100">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-300 to-pink-300 border-2 border-white"
                      />
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-semibold text-rose-500">98%</span> 满意度
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
