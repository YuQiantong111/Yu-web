import { useState } from 'react';
import { Play, Pause, Wind, Brain, Music, Phone, Clock, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { interventionResources } from '@/data/scales';

interface InterventionProps {
  onPageChange: (page: string) => void;
}

export function Intervention({ onPageChange }: InterventionProps) {
  const [activeResource, setActiveResource] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const resourcesByType = {
    breathing: interventionResources.filter((r) => r.type === 'breathing'),
    meditation: interventionResources.filter((r) => r.type === 'meditation'),
    music: interventionResources.filter((r) => r.type === 'music'),
    hotline: interventionResources.filter((r) => r.type === 'hotline'),
  };

  const typeConfig = {
    breathing: {
      title: '呼吸练习',
      description: '通过调节呼吸节奏，快速缓解焦虑和压力',
      icon: Wind,
      color: 'from-sky-400 to-blue-400',
      bgColor: 'bg-sky-50',
    },
    meditation: {
      title: '正念冥想',
      description: '培养专注力，提升自我觉察和内心平静',
      icon: Brain,
      color: 'from-violet-400 to-purple-400',
      bgColor: 'bg-violet-50',
    },
    music: {
      title: '音乐疗法',
      description: '借助自然声音和舒缓音乐，放松身心',
      icon: Music,
      color: 'from-emerald-400 to-teal-400',
      bgColor: 'bg-emerald-50',
    },
    hotline: {
      title: '求助热线',
      description: '专业心理援助，24小时为您服务',
      icon: Phone,
      color: 'from-rose-400 to-pink-400',
      bgColor: 'bg-rose-50',
    },
  };

  const togglePlay = (resourceId: string) => {
    if (activeResource === resourceId) {
      setIsPlaying(!isPlaying);
    } else {
      setActiveResource(resourceId);
      setIsPlaying(true);
    }
  };

  return (
    <section className="py-16 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题 */}
        <div className="text-center mb-12 lg:mb-16" data-animate="fade-up">
          <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 rounded-full text-sm font-medium mb-4">
            科学干预
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            放松训练资源
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            基于循证心理学的放松训练方法，帮助您缓解压力、改善睡眠、提升心理健康
          </p>
        </div>

        {/* 资源分类展示 */}
        <div className="space-y-12">
          {(Object.keys(resourcesByType) as Array<keyof typeof resourcesByType>).map(
            (type) => (
              <div key={type} data-animate="fade-up">
                {/* 分类标题 */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${typeConfig[type].color} flex items-center justify-center shadow-lg`}
                  >
                    {(() => {
                      const Icon = typeConfig[type].icon;
                      return <Icon className="w-6 h-6 text-white" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {typeConfig[type].title}
                    </h3>
                    <p className="text-sm text-gray-500">{typeConfig[type].description}</p>
                  </div>
                </div>

                {/* 资源卡片 */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {resourcesByType[type].map((resource) => (
                    <div
                      key={resource.id}
                      className={`group relative p-5 rounded-2xl ${typeConfig[type].bgColor} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${typeConfig[type].color} flex items-center justify-center`}
                        >
                          {(() => {
                            const Icon = typeConfig[type].icon;
                            return <Icon className="w-5 h-5 text-white" />;
                          })()}
                        </div>
                        {resource.duration && (
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <Clock className="w-4 h-4" />
                            <span>{resource.duration}</span>
                          </div>
                        )}
                      </div>

                      <h4 className="font-semibold text-gray-800 mb-2">{resource.title}</h4>
                      <p className="text-sm text-gray-600 mb-4">{resource.description}</p>

                      {type === 'hotline' ? (
                        <a
                          href={`tel:${resource.contact}`}
                          className="inline-flex items-center gap-2 text-rose-600 font-medium hover:underline"
                        >
                          <Phone className="w-4 h-4" />
                          {resource.contact}
                        </a>
                      ) : (
                        <button
                          onClick={() => togglePlay(resource.id)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            activeResource === resource.id && isPlaying
                              ? 'bg-rose-500 text-white'
                              : 'bg-white text-gray-700 hover:bg-rose-50'
                          }`}
                        >
                          {activeResource === resource.id && isPlaying ? (
                            <>
                              <Pause className="w-4 h-4" />
                              暂停
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4" />
                              开始练习
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>

        {/* 查看更多按钮 */}
        <div className="text-center mt-12">
          <Button
            onClick={() => onPageChange('intervention')}
            variant="outline"
            className="border-2 border-rose-200 text-rose-600 hover:bg-rose-50 rounded-full px-8"
          >
            查看全部资源
            <Heart className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
