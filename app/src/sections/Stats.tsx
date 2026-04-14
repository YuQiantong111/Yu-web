import { useCountAnimation } from '@/hooks/useScrollAnimation';
import { ClipboardList, Headphones, Users, ThumbsUp, BookOpen, Wind } from 'lucide-react';

export function Stats() {
  const testsRef = useCountAnimation(18, 2, '+');
  const audioRef = useCountAnimation(80, 2, '+');
  const usersRef = useCountAnimation(15, 2, 'K+');
  const satisfactionRef = useCountAnimation(98, 2, '%');
  const articlesRef = useCountAnimation(50, 2, '+');
  const exercisesRef = useCountAnimation(12, 2, '+');

  const stats = [
    {
      icon: ClipboardList,
      value: '18+',
      ref: testsRef,
      label: '专业心理测评工具',
      color: 'from-rose-400 to-pink-400',
    },
    {
      icon: Headphones,
      value: '80+',
      ref: audioRef,
      label: '科学放松训练资源',
      color: 'from-pink-400 to-fuchsia-400',
    },
    {
      icon: Users,
      value: '15K+',
      ref: usersRef,
      label: '帮助用户改善心理状态',
      color: 'from-fuchsia-400 to-purple-400',
    },
    {
      icon: ThumbsUp,
      value: '98%',
      ref: satisfactionRef,
      label: '用户满意度评价',
      color: 'from-purple-400 to-violet-400',
    },
    {
      icon: BookOpen,
      value: '50+',
      ref: articlesRef,
      label: '心理健康知识文章',
      color: 'from-violet-400 to-indigo-400',
    },
    {
      icon: Wind,
      value: '12+',
      ref: exercisesRef,
      label: '呼吸冥想练习',
      color: 'from-indigo-400 to-blue-400',
    },
  ];

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-50/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          data-stagger
          className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              data-stagger-item
              className="group relative bg-white rounded-3xl p-6 lg:p-8 shadow-lg shadow-rose-100/50 hover:shadow-xl hover:shadow-rose-200/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* 图标 */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <stat.icon className="w-7 h-7 text-white" />
              </div>

              {/* 数值 */}
              <div className="text-4xl lg:text-5xl font-bold text-gray-800 mb-2">
                <span ref={stat.ref}>{stat.value}</span>
              </div>

              {/* 标签 */}
              <p className="text-gray-500 text-sm lg:text-base">{stat.label}</p>

              {/* 悬停装饰 */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-rose-100/50 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
